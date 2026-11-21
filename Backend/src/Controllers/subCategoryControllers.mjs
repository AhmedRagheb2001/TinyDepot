import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc get All Subcategories 
//@Route GET /api/v1/subCategories
//@Access Private(needs an access token only)
export const getAllSubcategories = asyncHandler(async (req,res)=>{
    const allSubCategories = await prisma.subCategory.findMany({
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            category : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all the subcategories",
        allSubCategories 
    });
})

//@Desc Create a Subcategory 
//@Route POST /api/v1/categories/categoryId/subCategories
//@Access Private(needs an access token and admin permissions)
export const createSubCategory = asyncHandler (async(req,res) =>{
    const {name , description} = req.body;
    const {categoryId} = req.params;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please enter the categoryId");
    }
    if(!name)
    {
        res.status(400);
        throw new Error("Please enter the name of the subcategory");
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        res.status(404);
        throw new Error("The Category is not found");
    }
    const subCategoryFound = await prisma.subCategory.findUnique({
        where : {
            name : name
        }
    });
    if(subCategoryFound)
    {
        res.status(409);
        throw new Error("This Subcategory is already exist");
    }
    const newSubCategory = await prisma.subCategory.create({
        data : {
            name ,
            description,
            categoryId
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            category : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(201).json({
        message : "Here is the new Subcategory : ",
        newSubCategory,
    })
})

//@Desc get all Subcategories of a specific category
//@route GET /api/v1/categories/:categoryId/subCategories
//@Access private (needs only an access token )

export const getSubCategories= asyncHandler (async (req,res) =>{
    const {categoryId} = req.params;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please enter the categoryID")
    }
    const categoryFound = await prisma.category.findUnique({
        where :{
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        res.status(404);
        throw new Error("This category is not found")
    }
    const subcategories = await prisma.subCategory.findMany({
        where :{
            categoryId : categoryId
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            category : {
                select : {
                    name : true
                }
            }
        }
    })
    res.status(200).json({
        message : "Here are all the subcategories of this category : ",
        subcategories : subcategories
    })
})

//@Desc Update a specific SubCategory
//@Route PATCH /api/v1/subCategories/:subcategoryId
//@Access Private (needs both access token and Admin permissions)

export const updatingSubcategory = asyncHandler(async (req,res) =>{
    const {subcategoryId} = req.params;
    const{name,description} = req.body;
    if(!subcategoryId)
    {
        res.status(400);
        throw new Error("Please enter the subcategoryId")
    }
    const subCategoryFound = await prisma.subCategory.findUnique({
        where :{
            id : subcategoryId
        }
    });
    if(!subCategoryFound)
    {
        res.status(404);
        throw new Error("The subcategory is not found")
    }
    const updatedSubcategory = await prisma.subCategory.update({
        where : {
            id : subcategoryId
        },
        data : {
            name : name ,
            description : description
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            category : {
                select :{
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here is the updated subcategory : ",
        updatedSubcategory : updatedSubcategory
    });
})

//@Desc Deleting a specific subcategory
//@Route DELETE /api/v1/subCategories/:subcategoryId
//@Access Private(needs both access token and Admin permissions)
export const deleteSubcategory = asyncHandler(async(req,res) =>{
    const {subcategoryId} = req.params;
    if(!subcategoryId)
    {
        res.status(400);
        throw new Error("Please enter the subcategoryId")
    }
    const subcategoryFound = await prisma.subCategory.findUnique({
        where : {
            id : subcategoryId
        }
    });
    if(!subcategoryFound)
    {
        res.status(404);
        throw new Error("The subcategory is not found")
    }
    await prisma.subCategory.delete({
        where :{
            id : subcategoryId
        }
    })
    res.status(200).json({
        message : "The subcategory has been deleted successfully"
    });
})


//@Desc Deleting all subcategories of a specific category
//@Route DELETE /api/v1/categories/:categoryId/:subCategories
//@Access Private (needs both an access token and Admin permissions)
export const deleteSubcategories = asyncHandler (async (req,res)=>{
    const {categoryId} = req.params;
    if(!categoryId)
    {
        res.status(400);
        throw new Error("Please enter the categoryId")
    }
    const categoryFound = await prisma.category.findUnique({
        where :{
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        res.status(404);
        throw new Error("The category is not found");
    }
    await prisma.subCategory.deleteMany({
        where :{
            categoryId : categoryId
        }
    });
    res.status(200).json({
        message : "All the subcategories of this category have been deleted successfully"
    })
})