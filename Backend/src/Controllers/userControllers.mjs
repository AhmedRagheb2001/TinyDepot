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

//@Desc Update user account
//@Route PATCH /api/v1/users/:userId 
//@Access Private(needs an access token and permissions to perform this action)
export const updateUserAccount = asyncHandler(async(req,res) =>{
    const {firstName, lastName, email,password,role} = req.body;
    const {userId} = req.params;
    // const {role} = req.user
    if(!userId)
    {
        res.status(400);
        throw new Error("Please send s user id");
    }
    const updatedUser = await prisma.user.update({
        where : {
            id : userId
        },
        data :{
            firstName,
            lastName,
            email,
            password,
            role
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
        message : "Here is the updated user",
        updatedUser
    })
})

//@Desc Update My Account
//@Route PATCH /api/v1/users/me 
//@Access Private(needs an access token)
export const updateMyAccount = asyncHandler (async(req,res) =>{
    const {id} = req.user;
    const {firstName,lastName,email,password}= req.body;
    const userFound = await prisma.user.findUnique({
        where : {
            id : id
        }
    });
    if(!userFound)
    {
        res.status(404);
        throw new Error("The user is not found");
    }
    const updatedUser = await prisma.user.update({
        where : {
            id : id   
        },
        data : {
            firstName,
            lastName,
            email,
            password,
        },
        select :{
            id : true,
            firstName : true,
            lastName : true,
            email : true,
            role : true
        }
    });
    res.status(200).json({
        message : "Here is your updated account : ",
        updatedUser
    });
})

//@Desc Deleting My User Account
//@Route DELETE /api/v1/users/me
//@Access Private (needs an access token)
export const deleteMyAccount = asyncHandler(async(req,res) =>{
    const {id} = req.user;
    const userFound = await prisma.user.findUnique({
        where : {
            id : id
        }
    });
    if(!userFound)
    {
        res.status(404);
        throw new Error("The user is not found!");
    }
    await prisma.user.delete({
        where :{
            id : id
        }
    });
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.status(200).json({
        message : "Your user account has been removed successfully"
    });
})