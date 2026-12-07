import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

import {getAllCategoriesService,createCategoryService,
    updateCategoryService,deleteCategoryService,getCategoryService,deleteAllCategoriesService
} from "../Services/categoryServices.mjs";

//@Desc Get All Categories
//@Route GET /api/v1/categoreis
//@Access Private(needs an access token)
export const getAllCategories = asyncHandler(async(req,res) =>{
    const allCategories = await getAllCategoriesService();
    res.status(200).json({
        message : "Here are all the categories : ",
        allCategories : allCategories
    })
})

//@Desc Create a new category
//@Route POST /api/v1/categories
//@Access Private (needs an access token and a permission for Admin only)
export const addCategory = asyncHandler (async(req,res) =>{
    const newCategory = await createCategoryService(req.body);
    res.status(200).json({
        message : "The category has been added successfully, and here is its information : ",
        newCategory : newCategory
    });
})

//@Desc Updating a category information
//@Route PATCH /api/v1/categories/:categoryId
//@Access Private(needs an acess token and permissions for admin only)
export const updateCategory = asyncHandler(async(req,res) =>{
    const updatedCategory = await updateCategoryService(req.params,req.body);
    res.status(200).json({
        message : "Here is the updated category information : ",
        updatedCategory: updatedCategory
    });
});


//@Desc Deleting a category
//@Route DELETE /api/v1/categories/:categoryId
//@Access Private(needs an access token and permissions for Admin only)
export const deleteCategory = asyncHandler (async (req,res) =>{
    await deleteCategoryService(req.params);
    res.status(200).json({
        message : "The category has been removed successfully"
    });
})

//@Desc Get specific Category
//@Route Get /api/v1/categories/:categoryId
//access Private (needs an access token only)
export const getCategory = asyncHandler(async(req,res)=>{
    const categoryFound = await getCategoryService(req.params);
    res.status(200).json({
        message : "Here is the category Information : ",
        categoryFound : categoryFound
    })
})


//@Desc Delete all of the Categories
//@Route Delete /api/v1/categories
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllCategories = asyncHandler (async(req,res) =>{
    await deleteAllCategoriesService();
    res.status(200).json({
        message : "All of the Categories have been removed successfully"
    })
})