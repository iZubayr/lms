import express from "express"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
import categoriesControllers from "../controllers/categories.js"
const categoriesRouter = express.Router()

categoriesRouter
    .get('/getCategories',categoriesControllers.getCategories)
    .post('/createCategory',authGuard,roleGuard('admin','teacher'),categoriesControllers.createCategory)
    

export default categoriesRouter