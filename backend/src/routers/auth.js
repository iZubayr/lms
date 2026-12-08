import express from "express"
import middleware from "../middlewares/validations.js"
import authController from "../controllers/auth.js"
const router=express.Router()

router
    .post("/register",middleware.regisSchema,authController.register)
    .post("/login",middleware.loginSchema,authController.login)

export default router