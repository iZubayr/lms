import express from "express";
import coursesControllers from "../controllers/courses.js";
import middleware from "../middlewares/validations.js";
import authGuard from "../middlewares/auth.guard.js";
import roleGuard from "../middlewares/role.guard.js";
const coursesRouter = express.Router();

coursesRouter
    .get("/getCourses", coursesControllers.getCourses)
    .post("/createCourse",authGuard,roleGuard('teacher'), coursesControllers.createCourse)
    .delete("/deleteCourse/:courseId",authGuard,roleGuard('admin','teacher'), coursesControllers.deleteCourse)
    .patch("/updateCourse/:courseId",authGuard,roleGuard('admin','teacher'), middleware.updateCourseSchema, coursesControllers.updateCourse);

export default coursesRouter;