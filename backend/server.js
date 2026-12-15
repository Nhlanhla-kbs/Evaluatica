
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";  
import { Pool } from "pg";  


dotenv.config();
const app = express();
const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
});

const PORT = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


// testing connection
app.get("/", async (req, res) => {
    const result = await pool.query("SELECT current_database() AS db_name");
    res.send(result.rows[0]);
});


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

