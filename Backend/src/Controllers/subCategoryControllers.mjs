import asyncHandler from "express-async-handler";
import {getAllSubcategoriesService,
    createSubCategoryService,getSubCategoriesService,
    updateSubcategoryService,deleteSubcategoryService,
    deleteSubcategoriesService,deleteAllSubcategoriesService
} from "../Services/subCategoryServices.mjs";

//@Desc get All Subcategories 
//@Route GET /api/v1/subCategories
//@Access Private(needs an access token only)
export const getAllSubcategories = asyncHandler(async (req,res)=>{
    const allSubCategories = await getAllSubcategoriesService();
    res.status(200).json({
        message : "Here are all the subcategories",
        allSubCategories : allSubCategories
    });
})

//@Desc Create a Subcategory 
//@Route POST /api/v1/categories/categoryId/subCategories
//@Access Private(needs an access token and admin permissions)
export const createSubCategory = asyncHandler (async(req,res) =>{
    const newSubCategory = await createSubCategoryService(req.params,req.body);
    res.status(201).json({
        message : "Here is the new Subcategory : ",
        newSubCategory,
    })
})

//@Desc get all Subcategories of a specific category
//@route GET /api/v1/categories/:categoryId/subCategories
//@Access private (needs only an access token )
export const getSubCategories= asyncHandler (async (req,res) =>{
    const subcategories = await getSubCategoriesService (req.params);
    res.status(200).json({
        message : "Here are all the subcategories of this category : ",
        subcategories : subcategories
    })
})

//@Desc Update a specific SubCategory
//@Route PATCH /api/v1/subCategories/:subcategoryId
//@Access Private (needs both access token and Admin permissions)
export const updateSubcategory = asyncHandler(async (req,res) =>{
    const updatedSubcategory = await updateSubcategoryService(req.params,req.body);
    res.status(200).json({
        message : "Here is the updated subcategory : ",
        updatedSubcategory : updatedSubcategory
    });
})

//@Desc Deleting a specific subcategory
//@Route DELETE /api/v1/subCategories/:subcategoryId
//@Access Private(needs both access token and Admin permissions)
export const deleteSubcategory = asyncHandler(async(req,res) =>{
    await deleteSubcategoryService(req.params);
    res.status(200).json({
        message : "The subcategory has been deleted successfully"
    });
})


//@Desc Deleting all subcategories of a specific category
//@Route DELETE /api/v1/categories/:categoryId/:subCategories
//@Access Private (needs both an access token and Admin permissions)
export const deleteSubcategories = asyncHandler (async (req,res)=>{
    await deleteSubcategoriesService(req.params);
    res.status(200).json({
        message : "All the subcategories of this category have been deleted successfully"
    })
})


//@Desc Delete all of the Subcategories 
//@Route DELETE /api/v1/subCategories
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllSubcategories = asyncHandler(async(req,res) =>{
    await deleteAllSubcategoriesService();
    res.status(200).json({
        message : "All of the subCategories have been removed successfully"
    })
})