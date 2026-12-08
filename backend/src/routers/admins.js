import express from "express"
import adminControllers from "../controllers/admins.js"
import middleware from "../middlewares/validations.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
const adminRouters=express.Router()

adminRouters
    .post('/admins',authGuard,roleGuard('admin'),middleware.createAdminSchema,adminControllers.createAdmin)
    .get('/admins',authGuard,roleGuard('admin'),adminControllers.getAdmins)
    .delete('/admins/:adminId',authGuard,roleGuard('admin'),adminControllers.deleteAdmin)
    .put('/admins/:adminId',authGuard,roleGuard('admin'),middleware.updateAdminSchema,adminControllers.updateAdmin)

export default adminRouters