import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

export const createProductService = async(params,body)=>{
    const{subcategoryId} = params;
    const{name,barcode,description,price} = body;
    if(!name || !barcode)
    {
        throw new AppError("Please enter the name and the barcode of the product",400);
    }
    if(!subcategoryId)
    {
        throw new AppError("Please enter the subcategory id",400)
    }
    const subcategoryFound = await prisma.subCategory.findUnique({
        where :{
            id : subcategoryId
        }
    });
    if(!subcategoryFound)
    {
        throw new AppError("The subcategory is not found",404)
    }
    const newProduct = await prisma.product.create({
        data :{
            name : name,
            barcode : barcode,
            description : description,
            price : price,
            subCategoryId : subcategoryId
        },
        select :{
            id : true ,
            name : true,
            barcode : true,
            description : true,
            price : true,
            createdAt : true,
            updatedAt : true,
            subCategory : {
                select :{
                    name : true
                }
            }
        }
    });
    return newProduct;
}

export const getAllProductsService = async()=>{
    const allProducts = await prisma.product.findMany({
        select : {
            id : true ,
            name : true,
            barcode : true,
            description : true,
            price : true,
            createdAt : true,
            updatedAt : true,
            subCategory : {
                select : {
                    name : true
                }
            }
        }
    });
    return allProducts;
}

export const getProductsService = async(data)=>{
    const {subcategoryId} = data;
    if(!subcategoryId)
    {
        res.status(400);
        throw new Error("Please enter the subcategory ID")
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
    const products = await prisma.product.findMany({
        where : {
            subCategoryId : subcategoryId
        },
        select : {
            id : true,
            name : true,
            barcode : true,
            description : true,
            price : true,
            createdAt : true,
            updatedAt : true,
            subCategory : {
                select :{
                    name : true
                }
            }
        }
    });
    return products;
}

export const updateProductService = async(params,body)=>{
    const {productId} = params;
    const{name,barcode,description,price} =body;
    if(!productId)
    {
        throw new AppError("Please enter the product ID",400)
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404);
    }
    const updatedProduct = await prisma.product.update({
        where : {
            id : productId
        },
        data : {
            name : name ,
            barcode : barcode,
            description : description,
            price : price
        },
        select : {
            id : true,
            name : true,
            barcode : true,
            description : true,
            price : true,
            createdAt : true,
            updatedAt : true,
            subCategory : {
                select :{
                    name : true
                }
            }
        }
    });
    return updatedProduct;
}

export const deleteProductService = async(params) =>{
    const {productId} = params;
    if(!productId)
    {
        throw new AppError("Please enter the product ID",400)
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    })
    if(!productFound)
    {
        throw new AppError("This product is not found",404)
    }
    await prisma.product.delete({
        where :{
            id : productId
        }
    });
}

export const deleteProductsService= async(params)=>{
    const {subcategoryId} = params;
    if(!subcategoryId)
    {
        res.status(400);
        throw new Error("Please enter the subcategory ID")
    }
    const subcategoryFound = await prisma.subCategory.findUnique({
        where :{

            id : subcategoryId
        }
    });
    if(!subcategoryFound)
    {
        res.status(404);
        throw new Error("The subcategory is not found");
    }
    await prisma.product.deleteMany({
        where : {
            subCategoryId : subcategoryId
        }
    });
}

export const getProductService = async(params)=>{
    const{productId} = params;
    if(!productId)
    {
        throw new AppError("Please enter the product ID",400);
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        },
        select : {
            id : true,
            name : true,
            description : true,
            createdAt : true,
            updatedAt : true,
            subCategory : {
                select : {
                    name : true
                }
            }
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404);
    }
    return productFound;
}

export const deleteAllProductsService = async()=>{
    await prisma.product.deleteMany();
}