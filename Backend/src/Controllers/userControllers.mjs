import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc Get all the users 
//@Route GET /api/v1/users
//@Access Private (ADMIN, and Business owner only)
export const getAllUsers = asyncHandler(async(req,res) =>{
    const allUsers = await prisma.user.findMany({
        select : {
            id : true,
            firstName : true,
            lastName : true,
            email : true,
            role : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "Here are all the users : ",
        allUsers : allUsers
    })
})

//@Desc Delete a specific user 
//@Route DELETE /api/v1/users/:userId
//@Access Private (ADMIN, and Business owner only)
export const deleteUser = asyncHandler(async(req,res) =>{
    const {userId} = req.params;
    if(!userId)
    {
        res.status(400);
        throw new Error("Please enter the user id");
    }
    const userFound = await prisma.user.delete({
        where : {
            id : userId
        }
    })
    res.status(200).json({
        message : "The user has been deleted successfully"
    })
})

//@Desc Get a specific user
//@Route GET /api/v1/users/:userId
//@Access Private 
export const getUser = asyncHandler(async (req,res) =>{
    const {userId} = req.params;
    if(!userId)
    {
        res.status(400);
        throw new Error("Please enter the user id");
    }
    const userFound = await prisma.user.findUnique({
        where :{
            id : userId
        },
        select : {
            id : true,
            firstName : true,
            lastName : true,
            email : true,
            role : true
        }
    });
    res.status(200).json({
        message : "Here is the user info : ",
        userFound : userFound
    });
})