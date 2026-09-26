import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";


export const registerUser = asyncHandler(async (req,res) => {
    res.status(201).json({
        message : "The account has been created sucessfully"
    })
})

export const loginUser = asyncHandler(async(req,res) =>{
    res.status(200).json({
        message : "The user has been logined successfully"
    })
})