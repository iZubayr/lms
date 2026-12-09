import express from "express";
import lessonsControllers from "../controllers/lessons.js";
import authGuard from "../middlewares/auth.guard.js"
import roleGuard from "../middlewares/role.guard.js"

const lessonsRouter = express.Router();

lessonsRouter
    .get("/getLessons/:sectionId", lessonsControllers.getLessons)
    .post("/createLesson",authGuard,roleGuard('teacher'), lessonsControllers.createLesson)
    .delete("/deleteLesson/:lessonId",authGuard,roleGuard('teacher'), lessonsControllers.deleteLesson)
    .patch("/updateLesson/:lessonId",authGuard,roleGuard('teacher'), lessonsControllers.updateLesson);

export default lessonsRouter;