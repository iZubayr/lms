import teachersServices from "../services/teachers.js"
class TeachersControllers{
    async createTeacher(req, res, next){
        let resData = await teachersServices.createTeacher(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async getMyCourses(req, res, next){
        let resData = await teachersServices.getMyCourses(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async getTeachers(req, res, next){
        let resData = await teachersServices.getTeachers(next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async updateTeacher(req, res, next){
        let resData = await teachersServices.updateTeacher(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async deleteTeacher(req, res, next){
        let resData = await teachersServices.deleteTeacher(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const teachersControllers=new TeachersControllers()
export default teachersControllers