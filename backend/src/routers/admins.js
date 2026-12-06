import express from "express"
import adminControllers from "../controllers/admins.js"
import middleware from "../middlewares/validations.js"
const adminRouters=express.Router()

adminRouters
    .post('/api/v1/admins',middleware.createAdminSchema,adminControllers.createAdmin)
    .get('/api/v1/admins',adminControllers.getAdmins)
    .delete('/api/v1/admins/:adminId',adminControllers.deleteAdmin)
    .put('/api/v1/adminUpdate/:adminId',middleware.updateAdminSchema,adminControllers.updateAdmin)

export default adminRouters