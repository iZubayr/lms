import pool from "../config/db.js";
import { AllreadyExistsError, InternalServerError,BadRequestError, ForbiddenError } from "../utils/error.js";

class SectionsServices{
    async getSections(req, next){
        try {
            const {courseId}=req.params
            if(!courseId){
                return next(new BadRequestError(400,"Kurs tanlanmagan!"))
            }
            const resData=await pool.query('select * from sections where course_id=$1',[courseId])
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async createSection(req,next){
        try {
            const {id}=req.user
            const {name, course_id}=req.body
            let resData=await pool.query('select c.id from teachers t join courses c on t.id =c.teacher_id where t.id=$1 and c.id=$2',[id, course_id])
            if(!resData.rows[0]){
                return next(new ForbiddenError(403,"Boshqa bo'limga sizda ruxsat yo'q!"))
            }
            if(!name || !course_id){
                return next(new BadRequestError(400,"Bo'lim nomi va kurs id si bo'sh bo'lmasligi kerak!"))
            }
            let existSection=await pool.query('select * from sections where name=$1 and course_id=$2',[name, course_id])
            if(existSection.rows[0]){
                return next(new AllreadyExistsError(409,"Bu bo'lim ushbu kursda mavjud!"))
            }
            await pool.query('insert into sections(name, course_id) values ($1, $2)',[name, course_id])
            return {
                status:201,
                message:"Bo'lim qo'shildi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async deleteSection(req, next){
        try {
            const {sectionId}=req.params
            if(!sectionId){
                return next(new BadRequestError(400,"Bo'lim tanlanmagan!"))
            }
            await pool.query('delete from sections where id=$1',[sectionId])
            return {
                status:200,
                message:"Bo'lim o'chirildi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async updateSection(req, next){
        try {
            const {sectionId}=req.params
            const {name}=req.body
            if(!sectionId){
                return next(new BadRequestError(400,"Bo'lim tanlanmagan!"))
            }
            if(!name){
                return next(new BadRequestError(400,"Bo'lim nomi bo'sh bo'lmasligi kerak!"))
            }
            await pool.query('update sections set name=$1 where id=$2',[name, sectionId])
            return {
                status:200,
                message:"Bo'lim yangilandi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
}

const sectionsServices=new SectionsServices()
export default sectionsServices