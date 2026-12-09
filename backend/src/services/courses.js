import pool from "../config/db.js";
import {extname, join} from "path"
import { InternalServerError, NotFoundError,UnSupportedError } from "../utils/error.js";
class CoursesServices{
    async getCourses(next){
        try {
            let resData=await pool.query('select * from courses')
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async createCourse(req, next){
        try {
            const {name, description, level, price, categories_id, allowed}=req.body
            const {banner, intro_video}=req.files
            const {id}=req.user

            let allowedTypeVideo=['.avi','.mov','.mp4','.MP4']
            let allowedTypePhoto=['.jpg','.jpeg','.png','.svg']
            if(!allowedTypePhoto.includes(extname(banner.name))){
                return next(new UnSupportedError(415,"Bu format banner uchun qo'llab quvvatlanmaydi!"))
            }
            if(!allowedTypeVideo.includes(extname(intro_video.name))){
                return next(new UnSupportedError(415,"Bu format video uchun qo'llab quvvatlanmaydi!"))
            }

            let banner_name=Date.now()+extname(banner.name)
            let introVideo_name=Date.now()+extname(intro_video.name)

            const existCategory=await pool.query('select * from categories where id=$1',[categories_id])
            if(!existCategory.rows[0]){
                return next(new NotFoundError(404,'Bunday kategoriya mavjud emas!'))
            }

            await banner.mv(join(process.cwd(),'src','uploads','photos',banner_name))
            await intro_video.mv(join(process.cwd(),'src','uploads','videos',introVideo_name))
    
            await pool.query('insert into courses(name, description, teacher_id, level, price, categories_id, allowed, banner, intro_video) values($1,$2,$3,$4,$5,$6,$7,$8,$9)',[name, description, id, level, price, categories_id, allowed, banner_name, introVideo_name])
            
            return {
                status: 201,
                message: "Kurs muvaffaqiyatli qo'shildi! "
            }
            
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async deleteCourse(req, next){
        try {
            const {courseId}=req.params
            let resData = await pool.query('select * from courses where id=$1',[courseId])
            if(!resData.rows.length){
                return next(new NotFoundError(404,"Bunday kurs topilmadi!"))
            }
            await pool.query('delete from courses where id=$1',[courseId])
            return{
                status:200,
                message:"Kurs o'chirildi."
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async updateCourse(req, next){
        try {
            const {courseId}=req.params
            let existId = await pool.query('select id from courses where id=$1',[courseId])
            if(!existId.rows.length){
                return next(new NotFoundError(404,"Bunday kurs topilmadi!"))
            }
            let str =""
            for(let key in req.body){
                str+= `${key}='${req.body[key]}',`
            }
            let s=str.split("")
            s.splice(s.length-1,1)
            s=s.join("")
            
            await pool.query(`update courses set ${s} where id=$1`,[courseId])
            return{
                status:200,
                message:"Kurs ma'lumotlari yangilandi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
}

const coursesServices=new CoursesServices()
export default coursesServices