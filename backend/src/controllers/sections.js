import sectionsServices from "../services/sections.js"
import { InternalServerError } from "../utils/error.js"
class SectionsControllers{
    async getSections(req, res, next){
        const resData=await sectionsServices.getSections(req, next)
        if(resData){
            res.status(resData.status).json(resData)
        }
    }
    async createSection(req, res, next){
        const resData=await sectionsServices.createSection(req, next)
        if(resData){
            res.status(resData.status).json(resData)
        }
    }
    async deleteSection(req, res, next){
        const resData=await sectionsServices.deleteSection(req, next)
        if(resData){
            res.status(resData.status).json(resData)
        }
    }
    async updateSection(req, res, next){
        const resData=await sectionsServices.updateSection(req, next)
        if(resData){
            res.status(resData.status).json(resData)
        }
    }
}
const sectionsControllers=new SectionsControllers()
export default sectionsControllers