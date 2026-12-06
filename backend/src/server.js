import express from "express"
import { configDotenv } from "dotenv"
import adminRouter from "./routers/admins.js"
import teachersRouter from "./routers/teachers.js"
configDotenv()

const app = express()

app.use(express.json())
app.use(adminRouter)
app.use(teachersRouter)

app.listen(process.env.PORT, ()=> console.log("Server start running."))