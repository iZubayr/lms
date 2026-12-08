import authServices from "../services/auth.js";

class AuthController{
    async register(req,res,next){
        const resData=await authServices.register(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async login(req,res,next){
        const resData=await authServices.login(req,next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const authController=new AuthController()
export default authController