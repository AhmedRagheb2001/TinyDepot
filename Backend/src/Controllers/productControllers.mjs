import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc Create a new product
//@Route POST /api/v1/subCategories/:subcategoryId/products
//@Access Private (needs both an access token and Admin permissions)
export const createProduct = asyncHandler (async(req,res) =>{
    const {subcategoryId} = req.params;
    const{name,barcode,description,price} = req.body;
    if(!name || !barcode)
    {
        res.status(400);
        throw new Error("Please enter the name and the barcode of the product");
    }
    if(!subcategoryId)
    {
        res.status(400);
        throw new Error("Please enter the subcategory id")
    }
    const subcategoryFound = await prisma.subCategory.findUnique({
        where :{
            id : subcategoryId
        }
    });
    if(!subcategoryFound)
    {
        res.status(404);
        throw new Error("The subcategory is not found")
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
    res.status(201).json({
        message : "The product has been created successfully and there is its information : ",
        newProduct : newProduct
    });
})

//@Desc Get all the products 
//@Route GET /api/v1/products
//@Access Private (needs both an access token and Admin permissions)
export const getAllProducts = asyncHandler(async(req,res)=>{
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
    res.status(200).json({
        message : "Here are all the products : ",
        allProducts : allProducts
    });
})

//@Desc Get all the products of a specific subcategory
//@Route GET /api/v1/subCategories/:subcategoryId/products
//@Access Private(needs only an access token)
export const getProducts = asyncHandler(async(req,res) =>{
    const{subcategoryId} = req.params;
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
    res.status(200).json({
        message : "Here are all the products of this subcategory : ",
        products : products 
    });
})

//@Desc Update a specific product
//@Route PATCH /api/v1/products/:productId
//@Access Private (needs both an access token and Admin permissions)
export const updateProduct = asyncHandler(async(req,res) =>{
    const {productId} = req.params;
    const {name, barcode,description,price} = req.body;
    if(!productId)
    {
        res.status(400);
        throw new Error("Please enter the product ID")
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        res.status(404);
        throw new Error("This product is not found");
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
    res.status(200).json({
        message : "Here is the information of the updated product : ",
        updatedProduct : updatedProduct
    })
})

//@Desc Delete a specific product
//@Route DELETE /api/v1/products/:productId
//@Access Private (needs both an access token and Admin permissions)
export const deleteProduct = asyncHandler(async(req,res) =>{
    const {productId} = req.params;
    if(!productId)
    {
        res.status(400);
        throw new Error("Please enter the product ID")
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    })
    if(!productFound)
    {
        res.status(404);
        throw new Error("This product is not found")
    }
    await prisma.product.delete({
        where :{
            id : productId
        }
    });
    res.status(200).json({
        message : "The product has been deleted successfully"
    });
})


//@Desc Delete all the products of a specific subcategory
//@Route DELETE /api/v1/subCategories/:subcategoryId/products
//@Access Private (needs both an access token and Admin permissions)
export const deleteProducts = asyncHandler(async(req,res)=>{
    const {subcategoryId} = req.params;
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
    res.status(200).json({
        message : "All the products of this subcategory have beem removed successfully"
    });
})
