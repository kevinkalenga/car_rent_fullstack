import express from "express";
import dotenv from "dotenv";
dotenv.config({path: "config/.env.local"});
import {dbConnect} from './config/dbConnect'

const app = express();

app.use(express.json())

app.get("/", (req, res) => {
    res.send("dit it");
})

dbConnect()

const PORT = process.env.PORT || 4000 

async function startServer() {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} at http://localhost:${PORT}`)
  })
}

startServer();