import categoriesServices from "../services/categories.js"
class CategoriesControllers{
    async createCategory(req,res,next){
        const resData=await categoriesServices.createCategory(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async getCategories(req,res,next){
        const resData=await categoriesServices.getCategories(next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const categoriesControllers=new CategoriesControllers()
export default categoriesControllers