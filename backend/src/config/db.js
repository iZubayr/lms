import { Pool } from "pg";
import { configDotenv } from "dotenv";
configDotenv()

const pool = new Pool({
    user:process.env.DB_USER,
    port:process.env.DB_PORT,
    host:process.env.DB_HOST,
    database:process.env.DB_NAME,
    password:process.env.DB_PASSWORD
})
export default pool