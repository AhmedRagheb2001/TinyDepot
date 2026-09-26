import express from "express";
import cors from "cors";
import helmet from "helmet";
import {errorHandler} from "./Middlewares/errorHandler.mjs";
import authRoutes from "./Routes/authRoutes.mjs";
import userRoutes from "./Routes/userRoutes.mjs";

const app = express();

//Register public middleware 
app.use(cors({
    origin : "*"
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}))

//Register Routes
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1",userRoutes);
//Default GET route 
app.get("/",(req,res)=>{
    res.status(200).json({
        message : "Welcome to Tiny Depot"
    })
})

//Register the Error Handler Middleware
app.use(errorHandler);
export default app;