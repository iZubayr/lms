import argon2 from "argon2"
import pool from "../config/db.js"
import { AllreadyExistsError, InternalServerError } from "../utils/error.js"
class AdminServices{
    async addAdmin(req, next){
        try {
            const {fullname, phone, password} = req.body
            const hashPassword=await argon2.hash(password)
            const existPhone=await pool.query('select * from admins where phone=$1',[phone])
            if(existPhone.rows.length){
                return next(new AllreadyExistsError(409, "Bu telefon raqam allaqachon ro'yxatdan o'tgan!"))
            }
            await pool.query('insert into admins(fullname, phone, password) values($1,$2,$3)',[fullname,phone,hashPassword])
            return {
                status:201,
                message:"Admin yaratildi."
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async getAdmins(next){
        try {
            let resData = await pool.query('select id, fullname, phone, photo, role, status, created_at from admins')
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async deleteAdmin(req, next){
        try {
            const {adminId}=req.params
            let existId = await pool.query('select id from admins where id=$1',[adminId])
            if(!existId.rows[0]){
                return next(new InternalServerError(404, "Foydalanuvchi topilmadi!"))
            }
            await pool.query('delete from admins where id=$1',[adminId])
            return {
                status:200,
                message:"Foydalanuvchi o'chirildi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async updateAdmin(req, next){
        try {
            const {adminId}=req.params
            const {fullname, phone, password} = req.body
            let existId = await pool.query('select id from admins where id=$1',[adminId])
            if(!existId.rows[0]){
                return next(new InternalServerError(404, "Foydalanuvchi topilmadi!"))
            }
            if(!fullname && !phone && !password ){
                return next(new InternalServerError(400, "Ma'lumot kiritilmadi!"))
            }
            const hashPassword=await argon2.hash(password)

            let str=""
            str+=fullname ? 'fullname='+`'${fullname}'`:''
            str+=phone ? (fullname ? ',' : "")+'phone='+`'${phone}'` :''
            str+=password ? ((fullname || phone) ? ',' : '')+ 'password='+`'${hashPassword}'` : ''
            await pool.query(`update admins set ${str} where id=$1`,[adminId])
            return {
                status:200,
                message:"Foydalanuvchi profili yangilandi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
}
const adminServices=new AdminServices()
export default adminServices