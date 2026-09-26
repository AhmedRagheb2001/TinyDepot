import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

//Register public middleware 
app.use(cors({
    origin : "*"
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}))

//Register Routes

//Default GET route 
app.get("/",(req,res)=>{
    res.status(200).json({
        message : "Welcome to Tiny Depot"
    })
})

//Register the Error Handler Middleware


export default app;