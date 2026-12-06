import adminServices from "../services/admins.js"
class AdminControllers{
    async createAdmin(req, res){
        let resData=await adminServices.addAdmin(req)
        return res.status(resData.status).json(resData)
    }
    async getAdmins(req, res){
        let resData=await adminServices.getAdmins(req)
        return res.status(resData.status).json(resData)
    }
    async deleteAdmin(req, res){
        let resData=await adminServices.deleteAdmin(req)
        return res.status(resData.status).json(resData)
    }
    async updateAdmin(req, res){
        let resData=await adminServices.updateAdmin(req)
        return res.status(resData.status).json(resData)
    }
}
const adminControllers=new AdminControllers()
export default adminControllers