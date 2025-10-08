import express from "express"
import dotenv from "dotenv";
import MainRouter from "./routes/MainRouter.js";

dotenv.config();

const app = express()

app.use(express.json())
app.use("/api", MainRouter)

app.listen(process.env.PORT, ()=>{
    console.log(`🚀 Server running on port ${process.env.PORT}`)
})