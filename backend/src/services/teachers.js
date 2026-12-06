import pool from "../config/db.js"
import argon2 from "argon2"
class TeachersServices{
    async createTeacher(req){
        const {fullname, phone, password}=req.body
        let hashPassword = await argon2.hash(password)
        await pool.query('insert into teachers(fullname, phone, password) values($1,$2,$3)',[fullname, phone, hashPassword])
        return {
            status:201,
            message:"O'qituvchi qo'shildi!"
        }
    }
    async getTeachers(){
        let resData=await pool.query('select fullname, phone, role, status, created_at, photo from teachers;')
        return {
            status:200,
            data:resData.rows
        }
    }
    async updateTeacher(req){
        const {teacherId}=req.params    
          
        let existId = await pool.query('select id from teachers where id=$1',[teacherId])
        if(!existId.rows[0]){
            return {
                status:404,
                message:"Foydalanuvchi topilmadi!"
            }
        }
        if(Object.keys(req.body).length == 0){
            return{
                status:400,
                message:"Malumot kiritilmadi!"
            }
        }
        let str =""
        for(let key in req.body){
            str+=`${key}='${req.body[key]}',`
        }
        let s=str.split("")
        s.splice(s.length-1,1)
        s=s.join("")
        await pool.query(`update teachers set ${s} where id=$1`,[teacherId])
        return{
            status:200,
            message:"Foydalanuvchi profili yangilandi."
        }
    }
    async deleteTeacher(req){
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
    }
}
const teachersServices=new TeachersServices()
export default teachersServices