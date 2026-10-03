import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";
//@Desc Get All Categories
//@Route GET /api/v1/categoreis
//@Access Private(needs an access token)
export const getAllCategories = asyncHandler(async(req,res) =>{
    const allCategories = await prisma.category.findMany({
        select :{
        id : true,
        name : true,
        description : true,
        createdAt : true,
        updatedAt : true
    }
    });
    res.status(200).json({
        message : "Here are all the categories : ",
        allCategories
    })
})

//@Desc Create a new category
//@Route POST /api/v1/categories
//@Access Private (needs an access token and a permission for Admin only)
export const addCategory = asyncHandler (async(req,res) =>{
    const {name, description }= req.body;
    if(!name)
    {
        res.status(400);
        throw new Error("Please enter the Category information");
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            name : name
        }
    });
    if(categoryFound)
    {
        res.status(409);
        throw new Error("This category already exists");
    }
    const newCategory = await prisma.category.create({
        data :{
            name ,
            description
        },
        select :{
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
        }
    });
    res.status(200).json({
        message : "The category has been added successfully, and here is its information : ",
        newCategory
    });
})