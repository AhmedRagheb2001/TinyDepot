import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";
import {getAllUsersService,deleteUserService,getUserService,updateUserService,
    updateMyAccountService,deleteMyAccountService,deleteAllUsersService
} from "../Services/userServices.mjs";
//@Desc Get all the users 
//@Route GET /api/v1/users
//@Access Private (ADMIN, and Business owner only)
export const getAllUsers = asyncHandler(async(req,res) =>{
    const allUsers = await getAllUsersService();
    res.status(200).json({
        message : "Here are all the users : ",
        allUsers : allUsers
    })
})

//@Desc Delete a specific user 
//@Route DELETE /api/v1/users/:userId
//@Access Private (ADMIN, and Business owner only)
export const deleteUser = asyncHandler(async(req,res) =>{
    await deleteUserService(req.params);
    res.status(200).json({
        message : "The user has been deleted successfully"
    })
})

//@Desc Get a specific user
//@Route GET /api/v1/users/:userId
//@Access Private 
export const getUser = asyncHandler(async (req,res) =>{
    const userFound = await getUserService(req.params);
    res.status(200).json({
        message : "Here is the user info : ",
        userFound : userFound
    });
})

//@Desc Update user account
//@Route PATCH /api/v1/users/:userId 
//@Access Private(needs an access token and permissions to perform this action)
export const updateUserAccount = asyncHandler(async(req,res) =>{
    const updatedUser = await updateUserService(req.params,req.body);
    res.status(200).json({
        message : "Here is the updated user",
        updatedUser
    })
})

//@Desc Update My Account
//@Route PATCH /api/v1/users/me 
//@Access Private(needs an access token)
export const updateMyAccount = asyncHandler (async(req,res) =>{
    const updatedUser = await updateMyAccountService(req.user,req.body);
    res.status(200).json({
        message : "Here is your updated account : ",
        updatedUser
    });
})

//@Desc Deleting My User Account
//@Route DELETE /api/v1/users/me
//@Access Private (needs an access token)
export const deleteMyAccount = asyncHandler(async(req,res) =>{
    await deleteMyAccountService(req.user);
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken");
    res.status(200).json({
        message : "Your user account has been removed successfully"
    });
})


//@Desc Delete all of the user accounts
//@Route DELETE /api/v1/users
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllUsers = asyncHandler(async(req,res) =>{
    await deleteAllUsersService();
    res.status(200).json({
        message : "All the users have been removed successfully"
    });
})