import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";
import {updateUserSchema,updateMyAccountSchema} from "../Schemas/userSchemas.mjs";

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
    const {error,value} = updateUserSchema.validate(body);
    if(error)
    {
        throw new AppError(error.details[0].message,400);
    }
    const {firstName,lastName,email,role} = value;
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



//This is a service to update my account
export const updateMyAccountService = async(user,body) =>{
    const {id} = user;
    const {error,value} = updateMyAccountSchema.validate(body);
    if(error)
    {
        console.log(error);
        throw new AppError(error.details[0].message,400);
    }
    const {firstName,lastName,email,password} = value;
    const userFound = await prisma.user.findUnique({
        where : {
            id : id
        }
    });
    if(!userFound)
    {
        throw new AppError("The user is not found",404);
    }
    const updatedUser = await prisma.user.update({
        where : {
            id : id   
        },
        data : {
            firstName : firstName,
            lastName : lastName,
            email : email,
            password : password
        },
        select :{
            id : true,
            firstName : true,
            lastName : true,
            email : true,
            role : true
        }
    });
    return updatedUser;
}



//This is a service to delete my account
export const deleteMyAccountService = async(user)=>{
    const {id} = user;
    const userFound = await prisma.user.findUnique({
        where : {
            id : id
        }
    });
    if(!userFound)
    {
        throw new AppError("The user is not found",404);
    }
    await prisma.user.delete({
        where :{
            id : id
        }
    });
}




//This is a service to delete all of the users accounts
export const deleteAllUsersService = async()=>{
    await prisma.user.deleteMany();
}