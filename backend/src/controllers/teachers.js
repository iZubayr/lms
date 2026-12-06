import teachersServices from "../services/teachers.js"
class TeachersControllers{
    async createTeacher(req, res){
        let resData = await teachersServices.createTeacher(req)
        return res.status(resData.status).json(resData)
    }
    async getTeachers(req, res){
        let resData = await teachersServices.getTeachers()
        return res.status(resData.status).json(resData)
    }
    async updateTeacher(req, res){
        let resData = await teachersServices.updateTeacher(req)
        return res.status(resData.status).json(resData)
    }
    async deleteTeacher(req, res){
        let resData = await teachersServices.deleteTeacher(req)
        return res.status(resData.status).json(resData)
    }
}
const teachersControllers=new TeachersControllers()
export default teachersControllers