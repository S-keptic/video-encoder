import express from "express";
import healthRouter from "./routes/health.js";
import videoRouter from "./routes/videoRoutes";


const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.json({
        message:"Video Encoder api is running"
    })
})



app.use("/health",healthRouter)
app.use("/videos",videoRouter)
export default app;

