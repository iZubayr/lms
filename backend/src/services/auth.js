import pool from "../config/db.js";
import argon from "argon2";
import JWT from "jsonwebtoken"
import { InternalServerError, NotFoundError } from "../utils/error.js";
class AuthServices{
    async register(req, next){
        try {
            const {phone, password}= req.body
            const hashPassword=await argon.hash(password)
            await pool.query('insert into users(phone,password) values($1,$2)',[phone,hashPassword])

        } catch (error) {
            return next(new InternalServerError(500,error))
        }
    }
    async login(req, next){
        try {
            const {phone, password}=req.body
            if(!phone || !password){
                return{
                    status:400,
                    message:"Malumotlar kiritilishi shart!"
                }
            }
            let existUser=await pool.query('select * from admins where phone=$1',[phone])
            if(!existUser.rows.length){
                existUser=await pool.query('select * from teachers where phone=$1',[phone])
                if(!existUser.rows.length){
                    return next(new NotFoundError(404,"Foydalanuvchi yoki parol xato."))
                }
            }
            if(!await argon.verify(existUser.rows[0].password,password)){
                return next(new NotFoundError(404,"Foydalanuvchi yoki parol xato."))
            }
            let a=existUser.rows[0]
            return{
                status:201,
                message:"Tizimga kirdingiz!",
                role:a.role,
                accesToken: JWT.sign({id:a.id,phone:a.phone,role:a.role},process.env.JWT_SECRET,{expiresIn:"2h"}),
                refreshToken: JWT.sign({id:a.id,phone:a.phone,role:a.role},process.env.JWT_SECRET,{expiresIn:"24h"})
            }
            
        } catch (error) {
            return next(new InternalServerError(500,error))
        }
    }
}
const authServices=new AuthServices()
export default authServices