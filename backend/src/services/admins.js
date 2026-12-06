import argon2 from "argon2"
import pool from "../config/db.js"
class AdminServices{
    async addAdmin(req){
        const {fullname, phone, password} = req.body
        const hashPassword=await argon2.hash(password)
        await pool.query('insert into admins(fullname, phone, password) values($1,$2,$3)',[fullname,phone,hashPassword])
        return {
            status:201,
            message:"Admin yaratildi."
        }
    }
    async getAdmins(){
        let resData = await pool.query('select id, fullname, phone, photo, role, status, created_at from admins')
        return {
            status:200,
            data:resData.rows
        }
    }
    async deleteAdmin(req){
        const {adminId}=req.params
        let existId = await pool.query('select id from admins where id=$1',[adminId])
        if(!existId.rows[0]){
            return {
                status:404,
                message:"Foydalanuvchi topilmadi!"
            }
        }
        await pool.query('delete from admins where id=$1',[adminId])
        return {
            status:200,
            message:"Foydalanuvchi o'chirildi!"
        }
    }
    async updateAdmin(req){
        const {adminId}=req.params
        const {fullname, phone, password} = req.body
        let existId = await pool.query('select id from admins where id=$1',[adminId])
        if(!existId.rows[0]){
            return {
                status:404,
                message:"Foydalanuvchi topilmadi!"
            }
        }
        if(!fullname && !phone && !password ){
            return {
                status:400,
                message:"Ma'lumot kiritilmadi!"
            }
        }
        let str=""
        str+=fullname ? 'fullname='+`'${fullname}'`:''
        str+=phone ? (fullname ? ',' : "")+'phone='+`'${phone}'` :''
        str+=password ? ((fullname || phone) ? ',' : '')+ 'password='+`'${password}'` : ''
        await pool.query(`update admins set ${str} where id=$1`,[adminId])
        return {
            status:200,
            message:"Foydalanuvchi profili yangilandi!"
        }
    }
}
const adminServices=new AdminServices()
export default adminServices