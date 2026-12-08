import pool from "../config/db.js";
import { InternalServerError } from "../utils/error.js";

class LessonsServices{
    async getLessons(req, next){
        try {
            
        } catch (error) {
            next(new InternalServerError(500, error));
        }
    }
}

const lessonsServices=new LessonsServices()
export default lessonsServices