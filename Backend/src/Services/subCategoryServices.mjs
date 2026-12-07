import AppError from "../Utils/appError.mjs";
import prisma from "../Config/prisma.mjs";

//This is a service to get all of the subCategories
export const getAllSubcategoriesService = async() =>{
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
    return allSubCategories;
}


//This is a service to create a new subcategory
export const createSubCategoryService = async(params,body) =>{
    const {categoryId} = params;
    const {name,description} = body;
    if(!categoryId)
    {
        throw new AppError("Please enter the category ID",400);
    }
    if(!name)
    {
        throw new AppError("Please enter the name of the subcategory",400);
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        throw new AppError("The Category is not found",404);
    }
    const subCategoryFound = await prisma.subCategory.findUnique({
        where : {
            name : name
        }
    });
    if(subCategoryFound)
    {
        throw new AppError("This Subcategory is already exist",409);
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
    return newSubCategory;
}



//This is a service to get all the subCategories of a specific Category
export const getSubCategoriesService = async(params)=>{
    const {categoryId} = params;
    if(!categoryId)
    {
        throw new AppError("Please enter the category ID",400)
    }
    const categoryFound = await prisma.category.findUnique({
        where :{
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        throw new AppError("This category is not found",404)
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
    });
    return subcategories;
}


//This is a service to update a specific subcategory
export const updateSubcategoryService = async(params,body) =>{
    const {subcategoryId} = params;
    const{name, description} = body;
    if(!subcategoryId)
    {
        throw new AppError("Please enter the subcategoryId",400)
    }
    const subCategoryFound = await prisma.subCategory.findUnique({
        where :{
            id : subcategoryId
        }
    });
    if(!subCategoryFound)
    {
        throw new AppError("The subcategory is not found",404)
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
    return updatedSubcategory;
}




//This is a service to delete a specific subCategory
export const deleteSubcategoryService = async(params) =>{
    const {subcategoryId} = params;
    if(!subcategoryId)
    {
        throw new AppError("Please enter the subcategory ID",400)
    }
    const subcategoryFound = await prisma.subCategory.findUnique({
        where : {
            id : subcategoryId
        }
    });
    if(!subcategoryFound)
    {
        throw new AppError("The subcategory is not found",404);
    }
    await prisma.subCategory.delete({
        where :{
            id : subcategoryId
        }
    })
}


//This is a service to delete all the subCategories of a specific Category
export const deleteSubcategoriesService = async(params) =>{
    const {categoryId} = params;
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
}



//This is a service to delete all of the subCategories 
export const deleteAllSubcategoriesService = async() =>{
    await prisma.subCategory.deleteMany();
}