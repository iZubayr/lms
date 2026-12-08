import express from "express";
import lessonsControllers from "../controllers/lessons.js";
import middleware from "../middlewares/validations.js";
const lessonsRouter = express.Router();

lessonsRouter
    .get("/getLessons", lessonsControllers.getLessons)
    // .post("/createLesson", middleware.createLessonSchema, lessonsControllers.createLesson)
    // .delete("/deleteLesson/:lessonId", lessonsControllers.deleteLesson)
    // .patch("/updateLesson/:lessonId", middleware.updateLessonSchema, lessonsControllers.updateLesson);

export default lessonsRouter;