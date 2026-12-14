import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import AppError from "../Utils/appError.mjs";
dotenv.config();

const accessTokenValidate = (req,res,next)=>{
    const accessToken = req.cookies.accessToken;
    if(!accessToken)
    {
        return next(new AppError("Please send an access token",401))
    }
    try{
        const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
        req.user= decoded;
        next()
    }
    catch(err)
    {
        return next(new AppError ("Please send a valid access token",401))
    }
}

export default accessTokenValidate;