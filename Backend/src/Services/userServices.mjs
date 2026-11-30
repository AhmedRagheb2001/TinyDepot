import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

export const getAllUsersService = async() =>{
    const allUsers= await prisma.user.findMany({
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
    return allUsers;
}

export const deleteUserService = async(data)=>{
    const {userId} = data;
    if(!userId)
    {
        
        throw new AppError("Please enter the user id",400);
    }
    const userFound = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });
    if(!userFound)
    {
        throw new AppError("This user is not found",404);
    }
    await prisma.user.delete({
        where : {
            id : userId
        }
    });
}

export const getUserService = async(data)=>{
    const {userId} = data;
    if(!userId)
    {
        throw new AppError("Please enter the user id",400);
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
    return userFound;
}

export const updateUserService = async(params,body) =>{
    const {firstName, lastName, email,password,role} = body;
    const {userId} = params;
    if(!userId)
    {
        throw new AppError("Please enter the user ID",400);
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
    return updatedUser;
}


