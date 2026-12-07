import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

//This is a service to get all of the categories 
export const getAllCategoriesService = async() =>{
    const allCategories = await prisma.category.findMany({
        select :{
        id : true,
        name : true,
        description : true,
        createdAt : true,
        updatedAt : true
    }
    });
    return allCategories;
}


//This is a service to create a new category
export const createCategoryService = async(body) =>{
    const {name , description} = body;
    if(!name)
    {
        throw new AppError("Please enter the Category name",400);
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            name : name
        }
    });
    if(categoryFound)
    {
        throw new AppError("This category already exists",409);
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
    return newCategory;
}



//This is a service to update a specific category
export const updateCategoryService = async(params,body) =>{
    const {categoryId} = params;
    const {name, description} = body;
    if(!categoryId)
    {
        throw new AppError("Please enter the category ID",400);
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    }) 
    if(!categoryFound)
    {
        throw new AppError("The category is not found",404);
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
    return updatedCategory;
}



//This is a service to delete a specific category 
export const deleteCategoryService = async(params) =>{
    const {categoryId} = params;
    if(!categoryId)
    {
        throw new AppError("Please enter the category ID",400);
    }
    const categoryFound = await prisma.category.findUnique({
        where : {
            id : categoryId
        }
    });
    if(!categoryFound)
    {
        throw new AppError("The category is not found",404);
    }
    await prisma.category.delete({
        where : {
            id : categoryId
        }
    });
}


//This is a service to get a specific category
export const getCategoryService = async (params) =>{
    const {categoryId} = params;
    if(!categoryId)
    {
        throw new AppError("Please send a category ID",400)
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
        }
    })

    if(!categoryFound)
    {
        throw new AppError("The category is not found!",404);
    }
    return categoryFound;
}



//This is a service to delete all of the Categories
export const deleteAllCategoriesService = async()=>{
    await prisma.category.deleteMany();
}