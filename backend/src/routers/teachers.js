import express from "express"
import teachersControllers from "../controllers/teachers.js"
import middleware from "../middlewares/validations.js"
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"
const teachersRouter = express.Router()

teachersRouter
    .get('/getTeachers',authGuard,roleGuard('admin'),teachersControllers.getTeachers)
    .get('/getMyCourses',authGuard,roleGuard('teacher','admin'),teachersControllers.getMyCourses)
    .post('/createTeacher',authGuard,roleGuard('admin'),middleware.createTeacherSchema,teachersControllers.createTeacher)
    .delete('/deleteTeacher/:teacherId',authGuard,roleGuard('admin'),teachersControllers.deleteTeacher)
    .patch('/updateTeacher/:teacherId',authGuard,roleGuard('admin','teacher'),middleware.updateTeacherSchema,teachersControllers.updateTeacher)

export default teachersRouter