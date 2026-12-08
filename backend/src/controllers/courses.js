import coursesServices from "../services/courses.js";
class CoursesControllers{
    async getCourses(req, res, next){
        const resData=await coursesServices.getCourses(next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async createCourse(req,res,next){
        const resData=await coursesServices.createCourse(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async deleteCourse(req, res, next){
        const resData=await coursesServices.deleteCourse(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async updateCourse(req, res, next){
        const resData=await coursesServices.updateCourse(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const coursesControllers=new CoursesControllers()
export default coursesControllers