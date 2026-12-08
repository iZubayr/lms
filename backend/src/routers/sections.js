import express from "express";
import sectionsControllers from "../controllers/sections.js";
import roleGuard from "../middlewares/role.guard.js";
import authGuard from "../middlewares/auth.guard.js";
const sectionsRouter = express.Router();

sectionsRouter
    .get("/getSections/:courseId", sectionsControllers.getSections)
    .post("/createSection",authGuard,roleGuard('teacher'), sectionsControllers.createSection)
    .delete("/deleteSection/:sectionId", authGuard,roleGuard('admin','teacher'), sectionsControllers.deleteSection)
    .patch("/updateSection/:sectionId", authGuard,roleGuard('admin','teacher'), sectionsControllers.updateSection)

export default sectionsRouter;