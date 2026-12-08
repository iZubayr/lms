import express from "express";

import adminRouters from "./admins.js";
import teachersRouter from "./teachers.js";
import categoriesRouter from "./categories.js";
import coursesRouter from "./courses.js";
import authRouter from "./auth.js";
import sectionsRouter from "./sections.js";
import lessonsRouter from "./lessons.js";

const indexApp = express.Router();
    indexApp.use('/api/v1/',adminRouters);
    indexApp.use('/api/v1/',teachersRouter);
    indexApp.use('/api/v1/',categoriesRouter);
    indexApp.use('/api/v1/',coursesRouter);
    indexApp.use('/api/v1/',authRouter);
    indexApp.use('/api/v1/',sectionsRouter);
    indexApp.use('/api/v1/',lessonsRouter);

export default indexApp;