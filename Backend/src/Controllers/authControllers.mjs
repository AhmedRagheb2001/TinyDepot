import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import prisma from "../Config/prisma.mjs";
import accessTokenGenerate from "../Utils/generateAccessToken.mjs";

dotenv.config();

//@desc Register a new user
//@route POST /api/v1/auth/register
//@access Public
export const registerUser = asyncHandler(async (req,res) => {
    const {firstName,lastName, email, password} = req.body;
    if(!firstName || !lastName || !password || !email)
    {
        res.status(400);
        throw new Error("Please enter your information");
    }
    const userFound = await prisma.user.findUnique({
        where : {
            email
        }
    });
    if(userFound)
    {
        res.status(409);
        throw new Error ("This account already exists");
    }
    const hashedPassword = await bcrypt.hash(password,10);
    const user = await prisma.user.create({
        data :{
            firstName,
            lastName,
            email,
            password : hashedPassword
        }
    })
    return res.status(201).json({
        message :"The account has been created successfully",
        email : user.email
    })
})
//@Desc Login into existing account
//@Route POST /api/v1/auth/login
//@access Public
export const loginUser = asyncHandler(async(req,res) =>{
    const {email, password} = req.body;
    if(!email || !password)
    {
        res.status(400);
        throw new Error("Please enter your credentials")
    }
    const userFound = await prisma.user.findUnique({
        where : {
            email: email
        }
    });
    if(!userFound)
    {
        res.status(400);
        throw new Error("The email doesn't exist");
    }
    const isEqualed = await bcrypt.compare(password,userFound.password)
    if(!isEqualed)
    {
        res.status(400);
        throw new Error("Your password is incorrect");
    }
    const accessToken = accessTokenGenerate(userFound);
    const refreshToken = jwt.sign({
        id : userFound.id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn : "7d"
    });
    res.cookie("refreshToken", refreshToken, {maxAge : 1000*60*60*24*7,
        httpOnly : true,
        path: "/api/v1/auth/refresh"
    });
    res.cookie("accessToken",accessToken,{maxAge : 1000*60*15,
        httpOnly: true
    });
    res.status(200).json({
        message : `Login successfully`
    });
})

//@Desc Refresh the access token
//@Route POST /api/v1/auth/refresh
//@Access Public
export const refreshToken = asyncHandler (async (req,res) =>{
    const userId = req.userId;
    const userFound = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });

    const newAccessToken = accessTokenGenerate(userFound);

    res.clearCookie ("accessToken");
    res.cookie("accessToken",newAccessToken,{
        httpOnly : true,
        maxAge : 1000*60*15
    })
    res.status(200).json({
        message: "Here is the new access token"
    });
})

//@Desc Logout from the account
//@Route POST /api/v1/auth/logout
//@Access Private(needs an access token)
export const logout = (req,res) =>{
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken",
        {
            path : "/api/v1/auth/refresh"
        }
    );
    res.status(200).json({
        message : "Logout successfully"
    });
}

//@Desc Get the current authenticated user account
//@Route GET /api/v1/auth/me
//@Access Private (needs an access token)
export const getMyAccount = asyncHandler(async(req,res) =>{
    const {id, firstName, lastName, email, role} = req.user;
    res.status(200).json({
        message : "Here is the user information",
        id, 
        firstName,
        lastName,
        email,
        role
    })
})