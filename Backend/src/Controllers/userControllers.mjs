import asyncHandler from "express-async-handler";

export const getAllUsers = asyncHandler(async(req,res) =>{
   
})

export const deleteUser = asyncHandler(async(req,res) =>{
    res.status(200).json({
        message : "The user has been deleted successfully"
    })
})