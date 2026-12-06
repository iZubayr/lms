import { createAdminSchema, updateAdminSchema, createTeacherSchema, updateTeacherSchema } from "../utils/validations.js";
export default {
    createAdminSchema : (req, res, next)=>{
        const {error}=createAdminSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    updateAdminSchema : (req, res, next)=>{
        const {error}=updateAdminSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    createTeacherSchema : (req, res, next)=>{
        const {error}=createTeacherSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    updateTeacherSchema : (req, res, next)=>{
        const {error}=updateTeacherSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    }
}