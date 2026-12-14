
import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import dotenv from "dotenv";    

dotenv.config();
const app = express();

const PORT = process.env.PORT || 3000;

//Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

