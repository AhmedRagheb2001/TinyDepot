import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

//This is a service to create a new product
export const createProductService = async(params,body)=>{
    const{subcategoryId,supplierId} = params;
    const{name,barcode,description,price} = body;
    if(!name || !barcode)
    {
        throw new AppError("Please enter the name and the barcode of the product",400);
    }
    if(!subcategoryId)
    {
        throw new AppError("Please enter the subcategory ID",400)
    }
    if(!supplierId)
    {
        throw new AppError("Please enter the supplier ID",400)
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
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound){
        throw new AppError("This supplier is not found");
    }
    const newProduct = await prisma.product.create({
        data :{
            name : name,
            barcode : barcode,
            description : description,
            price : price,
            subCategoryId : subcategoryId,
            supplierId : supplierId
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
            },
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    return newProduct;
}

//This is a service to get all of the products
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
            },
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    return allProducts;
}

//This is a service to get all the products of a specific subCategory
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
            },
            supplier : {
                select :{
                    name : true,
                    email : true
                }
            }
        }
    });
    return products;
}

//This is a service to update a specific product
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
            price : price,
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
            },
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    return updatedProduct;
}

//This is a service to delete a specific product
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
//This is a service to delete all the products of a specific subCategory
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
//This is a service to get a specific product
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
            },
            supplier : {
                name : true,
                email : true
            }
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404);
    }
    return productFound;
}
//This is a service to delete all the products
export const deleteAllProductsService = async()=>{
    await prisma.product.deleteMany();
}

//This is the service to get all the products that are supplied by a specific supplier
export const getSupplierProductsService = async(params) =>{
    const {supplierId} = params;
    if(!supplierId)
    {
        res.status(400);
        throw new Error("Please enter the supplier ID");
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        res.status(404);
        throw new Error("This supplier is not found");
    }
    const products = await prisma.product.findMany({
        where : {
            supplierId : supplierId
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
                select : {
                    name : true
                }
            },
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    return products;
}