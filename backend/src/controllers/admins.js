import adminServices from "../services/admins.js"
class AdminControllers{
    async createAdmin(req, res, next){
        let resData=await adminServices.addAdmin(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async getAdmins(req, res, next){
        let resData=await adminServices.getAdmins(next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async deleteAdmin(req, res, next){
        let resData=await adminServices.deleteAdmin(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
    async updateAdmin(req, res, next){
        let resData=await adminServices.updateAdmin(req, next)
        if(resData){
            return res.status(resData.status).json(resData)
        }
    }
}
const adminControllers=new AdminControllers()
export default adminControllers