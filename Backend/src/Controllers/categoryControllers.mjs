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

//@Desc Updating a category information
//@Route PATCH /api/v1/categories/:categoryId
//@Access Private(needs an acess token and permissions for admin only)
export const updateCategory = asyncHandler(async(req,res) =>{
    const {categoryId} = req.params;
    const {name,description} = req.body;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please send a categoryId");
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    }) 
    if(!categoryFound)
    {
        res.status(404);
        throw new Error("The category is not found");
    }
    const updatedCategory = await prisma.category.update({
        where :{
            id : categoryId
        },
        data : {
            name ,
            description
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "Here is the updated category information : ",
        updatedCategory
    });
});


//@Desc Deleting a category
//@Route DELETE /api/v1/categories/:categoryId
//@Access Private(needs an access token and permissions for Admin only)
export const deleteCategory = asyncHandler (async (req,res) =>{
    const {categoryId} = req.params;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please send a category id");
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        res.status(404);
        throw new Error("The category is not found");
    }
    await prisma.category.delete({
        where : {
            id : categoryId
        }
    });
    res.status(200).json({
        message : "The category has been removed successfully"
    });
})

//@Desc Get specific Category
//@Route Get /api/v1/categories/:categoryId
//access Private (needs an access token only)
export const getCategory = asyncHandler(async(req,res)=>{
    const {categoryId} = req.params;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please send a categoryId")
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            subCategories : {
                select : {
                    id : true ,
                    name : true,
                    description : true,
                    createdAt : true,
                    updatedAt : true
                }
            }
        }
    })

    if(!categoryFound)
    {
        res.status(404);
        throw new Error("The category is not found!");
    }
    res.status(200).json({
        message : "Here is the category Information : ",
        categoryFound
    })
})