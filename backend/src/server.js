import express from "express"
import { configDotenv } from "dotenv"
import indexApp from "./routers/index.js"
import fileUpload from "express-fileupload"
import fs from "fs"
import { join } from "path"
configDotenv()

const app = express()

app.use(express.json())
app.use(fileUpload())
app.use(indexApp)

app.use((error, req, res, next)=>{
    if(error.status < 500 ){
        return res.status(error.status).json({
            status:error.status,
            message:error.message
        })
    }
    fs.appendFileSync(join(process.cwd(),'src','log','logs.txt'),`
[${new Date().toLocaleString()}_${req.method}_${req.url}_${req.name}_${req.message}]
    `)
    return res.status(500).json({
        status: error.message,
        message:"Serverda xatolik yuz berdi!"
    })
})

app.listen(process.env.PORT, ()=> console.log("Server start running."))