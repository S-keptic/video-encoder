import express from "express"

const app = express()

app.use(express.json())

app.get("/",(req,res)=>{
    res.json({
        message:"Video Encoder api is running"
    })
})

export default app;

