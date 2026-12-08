import pool from "../config/db.js"
import { InternalServerError, NotFoundError } from "../utils/error.js"
import argon from "argon2"
class TeachersServices{
    async createTeacher(req,next){
        try {
            const {fullname, phone, password}=req.body
            const hashPassword = await argon.hash(password)
            await pool.query('insert into teachers(fullname, phone, password) values($1,$2,$3)',[fullname, phone, hashPassword])
            return {
                status:201,
                message:"O'qituvchi qo'shildi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async getMyCourses(req,next){
        try {
            const {id}=req.user
            let existId = await pool.query('select id from teachers where id=$1',[id])
            if(!existId.rows[0]){
                return next(new NotFoundError(404,"Foydalanuvchi topilmadi!"))
            }
            let resData=await pool.query('select * from courses where teacher_id=$1',[id])
            if(!resData.rows[0]){
                return next(new NotFoundError(404,"Kurslar topilmadi!"))
            }
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async getTeachers(next){
        try {
            let resData=await pool.query('select id, fullname, phone, role, status, created_at, photo from teachers;')
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async updateTeacher(req,next){
        try {
            const {teacherId}=req.params        
            let existId = await pool.query('select id from teachers where id=$1',[teacherId])
            if(!existId.rows[0]){
                return {
                    status:404,
                    message:"Foydalanuvchi topilmadi!"
                }
            }
            if(req.body.password){
                const hashPassword=await argon.hash(req.body.password)
                req.body.password=hashPassword
            }
            let str =""
            for(let key in req.body){
                str+= `${key}='${req.body[key]}',`
            }
            let s=str.split("")
            s.splice(s.length-1,1)
            s=s.join("")
            
            await pool.query(`update teachers set ${s} where id=$1`,[teacherId])
            return{
                status:200,
                message:"O'qituvchi ma'lumotlari yangilandi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async deleteTeacher(req,next){
        try {
            const {teacherId}=req.params
            let existId = await pool.query('select id from teachers where id=$1',[teacherId])
            if(!existId.rows[0]){
                return {
                    status:404,
                    message:"Foydalanuvchi topilmadi!"
                }
            }
            await pool.query(`update teachers set status='inactive' where id=$1;`,[teacherId])
            return {
                status:200,
                message:`O'qituvchi o'chirildi!`
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
}
const teachersServices=new TeachersServices()
export default teachersServices