import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import {PrismaPg} from "@prisma/adapter-pg";
import {PrismaClient} from "@prisma/client"
import dotenv from "dotenv";

dotenv.config();

const adapter = new PrismaPg({
    connectionString : process.env.DATABASE_URL
})
const prisma = new  PrismaClient({adapter});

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
        throw new Error ("This account already exists")
    }
    const hashedPassword = await bcrypt.hash(password,10);
    return res.status(200).json({
        hashedPassword : hashedPassword
    })

})

export const loginUser = asyncHandler(async(req,res) =>{
    res.status(200).json({
        message : "The user has been logined successfully"
    })
})