import pool from "../config/db.js"
import{ InternalServerError } from "../utils/error.js"
class CategoriesServices{
    async getCategories(next){
        try {
            let resData=await pool.query('select * from categories')
            return {
                status:200,
                data:resData.rows
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
    }
    async createCategory(req, next){
        try {
            const {name}=req.body
            if(!name){
                return {
                    status:400,
                    message:"Ma'lumot kiritilmadi!"
                }
            }
            let existCategory=await pool.query('select id from categories where name=$1',[name])
            if(existCategory.rows[0]){
                return {
                    status:400,
                    message:"Bunday kategoriya mavjud!"
                }
            }
            await pool.query('insert into categories(name) values($1)',[name])
            return {
                status:201,
                message:"Kategoriya yaratildi!"
            }
        } catch (error) {
            next(new InternalServerError(500,error))
        }
        }
}
const categoriesServices=new CategoriesServices()
export default categoriesServices