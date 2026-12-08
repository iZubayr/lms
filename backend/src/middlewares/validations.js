import { createAdminSchema, updateAdminSchema, createTeacherSchema, updateTeacherSchema, loginSchema, regisSchema,updateCourseSchema,createCourseSchema } from "../utils/validations.js";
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
    },
    loginSchema : (req, res, next)=>{
        const {error}=loginSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    regisSchema : (req, res, next)=>{
        const {error}=regisSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    createCourseSchema : (req, res, next)=>{
        const {error}=updateCourseSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    },
    updateCourseSchema : (req, res, next)=>{
        const {error}=updateCourseSchema.validate(req.body)
        if(error){
            return res.status(400).json({
                status:400,
                message:error.message
            })
        }
        return next()
    }
}