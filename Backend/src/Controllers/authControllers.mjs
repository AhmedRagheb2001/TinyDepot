import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import prisma from "../Config/prisma.mjs";
dotenv.config();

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
    console.log(`This is the hash of the password entered : ${await bcrypt.hash(password,10)}`);
    console.log(`This is the stored hash password : ${userFound.password}`);
    const isEqualed = await bcrypt.compare(password,userFound.password)
    if(!isEqualed)
    {
        res.status(400);
        throw new Error("Your password is incorrect");
    }
    const accessToken = jwt.sign({
        id : userFound.id,
        email : userFound.email,
        role : userFound.role,
    },
    process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn : "15m"
    });
    res.cookie("acessToken",accessToken,{maxAge : 1000*60*15,
        httpOnly: true
    });
    res.status(200).json({
        message : `Login successfully`
    });
})