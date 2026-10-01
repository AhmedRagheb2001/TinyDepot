import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const accessTokenValidate = (req,res,next)=>{
    const accessToken = req.cookies.accessToken;
    if(!accessToken)
    {
        res.status(401);
        return next(new Error("Please send an access token"))
    }
    try{
        const decoded = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);
        req.user= decoded;
        next()
    }
    catch(err)
    {
        res.status(401);
        return next(new Error ("Please send a valid access token"))
    }
}

export default accessTokenValidate;