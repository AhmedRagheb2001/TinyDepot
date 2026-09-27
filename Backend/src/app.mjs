import express from "express";
import cors from "cors";
import helmet from "helmet";
import {errorHandler} from "./Middlewares/errorHandler.mjs";
import authRoutes from "./Routes/authRoutes.mjs";
import userRoutes from "./Routes/userRoutes.mjs";
import cookieParser from "cookie-parser";

const app = express();

//Register public middleware 
app.use(cors({
    origin : "*"
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

//Register Routes
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1",userRoutes);
//Default GET route 
app.get("/",(req,res)=>{
    res.cookie("accessToken", "Ahmed2001", {
        httpOnly : true,
        sameSite : "lax"
    })
    res.status(200).json({
        message : "Welcome to Tiny Depot"
    })
})

//Register the Error Handler Middleware
app.use(errorHandler);
export default app;