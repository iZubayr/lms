import pool from "../config/db.js";
import { ConflictError, ForbiddenError, InternalServerError, NotFoundError, UnSupportedError } from "../utils/error.js";
import {extname, join} from "path"
import fs from "fs"

class LessonsServices{
    async getLessons(req, next){
        try {
            const {sectionId}=req.params
            const existSection=await pool.query('select * from sections where id=$1',[sectionId])
            if(!existSection.rows.length){
                return next(new NotFoundError(404, "Bo'lim topilmadi!"))
            }
            const resData=await pool.query('select * from lessons where section_id=$1',[sectionId])
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500, error));
        }
    }
    async createLesson(req, next){
        try {
            const {section_id, name, description}=req.body
            const {file}=req.files

            if(!file){
                return next(new NotFoundError(404, "Video fayl topilmadi!"))
            }
            const existLesson=await pool.query('select * from lessons where section_id=$1 and name=$2',[section_id, name])
            if(existLesson.rows.length){
                return next(new ConflictError(409, "Bu nomdagi dars allaqachon mavjud!"))
            }
            const permissionFormat=['.avi','.mp4','.MP4']
            if(!permissionFormat.includes(extname(file.name))){
                return next(new UnSupportedError(415, "Faqat video format qo'shish mumkin!"))
            }
            const existSection=await pool.query('select * from sections where id=$1',[section_id])
            if(!existSection.rows.length){
                return next(new NotFoundError(404, "Bo'lim topilmadi!"))
            }
            const permission=await pool.query('select * from sections s join courses c on s.course_id=c.id where s.id=$1',[section_id])
            if(permission.rows[0].teacher_id!=req.user.id){
                return next(new ForbiddenError(403, "Sizda bu bo'limga dars qo'shish huquqi yo'q!"))
            }
            const fileName=Date.now() + extname(file.name)


            file.mv(join(process.cwd(),'src','uploads','videos',fileName),(err)=>{
                if(err){
                    console.log(err)
                }
            })   
            await pool.query('insert into lessons(section_id, name, description, file) values($1,$2,$3,$4)',[section_id, name, description, fileName])
            return{
                status:200,
                message:"Dars muvaffaqiyatli qo'shildi!"
            }
        } catch (error) {
            console.log(error)
            next(new InternalServerError(500, error));
        }
    }
    async deleteLesson(req, next){
        try {
            const {lessonId}=req.params
            const existLesson=await pool.query('select * from lessons where id=$1',[lessonId])
            if(!existLesson.rows.length){
                return next(new InternalServerError(404, "Dars topilmadi!"))
            }
            const permission=await pool.query('select * from lessons l join sections s on l.section_id=s.id join courses c on s.course_id=c.id where l.id=$1 and c.teacher_id=$2',[lessonId, req.user.id])
            if(!permission.rows.length){
                return next(new InternalServerError(403, "Sizda bu darsni o'chirish huquqi yo'q!"))
            }
            await pool.query('delete from lessons where id=$1',[lessonId])
            return{
                status:200,
                message:"Dars muvaffaqiyatli o'chirildi!"
            }
        } catch (error) {
            next(new InternalServerError(500, error));
        }
    }
    async updateLesson(req, next){
        try {
            const {lessonId}=req.params
            const existLesson=await pool.query('select * from lessons where id=$1',[lessonId])
            if(!Object.keys(req.body).length && !req.files){
                return next(new NotFoundError(400, "Yangilash uchun ma'lumotlar topilmadi!"))
            }
            if(!existLesson.rows.length){
                return next(new InternalServerError(404, "Dars topilmadi!"))
            }
            const permission=await pool.query('select * from lessons l join sections s on l.section_id=s.id join courses c on s.course_id=c.id where l.id=$1 and c.teacher_id=$2',[lessonId, req.user.id])
            if(!permission.rows.length){
                return next(new InternalServerError(403, "Sizda bu darsni yangilash huquqi yo'q!"))
            }
            if(req.files){
                const permissionFormat=['.avi','.mp4','.MP4']
                if(!permissionFormat.includes(extname(req.files.file.name))){
                    return next(new UnSupportedError(415, "Faqat video format qo'shish mumkin!"))
                }
                const fileName=Date.now() + extname(req.files.file.name)
                req.body.file=fileName
                req.files.file.mv(join(process.cwd(),'src','uploads','videos',fileName),(err)=>{
                    if(err){
                        console.log(err)
                    }
                })
                
                const oldFile=existLesson.rows[0].file
                if(oldFile){
                    fs.unlink(join(process.cwd(),'src','uploads','videos',oldFile),(err)=>{
                        if(err){
                            console.log(err)
                        }
                    })
                }
            }
            let str =""
            for(let key in req.body){
                str+= `${key}='${req.body[key]}',`
            }
            let s=str.split("")
            s.splice(s.length-1,1)
            s=s.join("")
            
            await pool.query(`update lessons set ${s} where id=$1`,[lessonId])

            return{
                status:200,
                message:"Dars muvaffaqiyatli yangilandi!"
            }
        } catch (error) {
            next(new InternalServerError(500, error));
        }
    }
}
const lessonsServices=new LessonsServices()
export default lessonsServices