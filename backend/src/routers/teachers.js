import express from "express"
import teachersControllers from "../controllers/teachers.js"
import middleware from "../middlewares/validations.js"
const teachersRouter = express.Router()

teachersRouter
    .get('/api/v1/getTeachers',teachersControllers.getTeachers)
    .post('/api/v1/teachers',middleware.createTeacherSchema,teachersControllers.createTeacher)
    .delete('/api/v1/teacher/:teacherId',teachersControllers.deleteTeacher)
    .patch('/api/v1/updateTeacher/:teacherId',middleware.updateTeacherSchema,teachersControllers.updateTeacher)

export default teachersRouter