import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const accessTokenGenerate = (user) =>{
    const accessToken = jwt.sign({
        id : user.id,
        firstName : user.firstName,
        lastName : user.lastName,
        email : user.email,
        role : user.role
    },
    process.env.ACCESS_TOKEN_SECRET,
    {expiresIn : "15m"});
    return accessToken;
}

export default accessTokenGenerate;