import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";
import bcrypt from "bcrypt";
import accessTokenGenerate from "../Utils/generateAccessToken.mjs";
import {registerSchema,loginSchema} from "../Schemas/authSchemas.mjs";

//This is a service to register a new user account
export const registerUserService = async(body) =>{
    const {error,value} = registerSchema.validate(body);
    if(error)
    {
        throw new AppError(error.details[0].message,400);
    }
    const {firstName,lastName,email,password} = value;
    const userFound = await prisma.user.findUnique({
        where : {
            email : email
        }
    });
    if(userFound)
    {
        throw new AppError ("This account already exists",409);
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const newUser = await prisma.user.create({
        data :{
            firstName : firstName,
            lastName : lastName,
            email : email,
            password : hashedPassword
        },
        select : {
            firstName : true,
            lastName : true,
            email : true
        }
    });
    return newUser;
}



//This is a service that the user log in to his account
export const loginUserService = async(body)=>{
    const {error,value} = loginSchema.validate(body);
    if(error)
    {
        throw new AppError(error.details[0].message,400);
    }
    const {email,password} = value;
    const userFound = await prisma.user.findUnique({
        where : {
            email: email
        }
    });
    if(!userFound)
    {
        throw new AppError("The email doesn't exist",404);
    }
    const isEqualed = await bcrypt.compare(password,userFound.password)
    if(!isEqualed)
    {
        throw new Error("Your password is incorrect",401);
    }
    return userFound;
}


//This is a service to refresh an access token 
export const refreshTokenService = async(userId)=>{
    const userFound = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });
    const newAccessToken = accessTokenGenerate(userFound);
    return newAccessToken;
}
