import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const refreshTokenValidate = (req,res,next) =>{
    const refreshToken = req.cookies.refreshToken;
    if(!refreshToken)
    {
        res.status(401);
        return next(new Error("Please send a refresh token"));
    }
    try{
        const user = jwt.verify(refreshToken,process.env.REFRESH_TOKEN_SECRET);
        req.userId= user.id;
        next();
    }
    catch(err)
    {
        res.status(401);
        return next(new Error("Please send a valid refresh token"));
    }
}

export default refreshTokenValidate;