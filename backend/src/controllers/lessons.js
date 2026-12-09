import lessonsServices from "../services/lessons.js"
class LessonsControllers{
    async getLessons(req, res, next){
        const resData=await lessonsServices.getLessons(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async createLesson(req, res, next){
        const resData=await lessonsServices.createLesson(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async deleteLesson(req, res, next){
        const resData=await lessonsServices.deleteLesson(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async updateLesson(req, res, next){
        const resData=await lessonsServices.updateLesson(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const lessonsControllers=new LessonsControllers()
export default lessonsControllers