import asyncHandler from "express-async-handler";
import {createProductService,getAllProductsService,
    getProductsService,updateProductService,
    deleteProductService,deleteProductsService,getProductService,
    deleteAllProductsService,getSupplierProductsService
} from "../Services/productServices.mjs";

//@Desc Create a new product
//@Route POST /api/v1/subCategories/:subcategoryId/suppliers/:supplierId/products
//@Access Private (needs both an access token and Admin permissions)
export const createProduct = asyncHandler (async(req,res) =>{
    const newProduct = await createProductService(req.params,req.body);
    res.status(201).json({
        message : "The product has been created successfully and there is its information : ",
        newProduct : newProduct
    });
})

//@Desc Get all the products 
//@Route GET /api/v1/products
//@Access Private (needs both an access token and Admin permissions)
export const getAllProducts = asyncHandler(async(req,res)=>{
    const allProducts = await getAllProductsService();
    res.status(200).json({
        message : "Here are all the products : ",
        allProducts : allProducts
    });
})

//@Desc Get all the products of a specific subcategory
//@Route GET /api/v1/subCategories/:subcategoryId/products
//@Access Private(needs only an access token)
export const getProducts = asyncHandler(async(req,res) =>{
    const products = await getProductsService(req.params);
    res.status(200).json({
        message : "Here are all the products of this subcategory : ",
        products : products 
    });
})

//@Desc Update a specific product
//@Route PATCH /api/v1/products/:productId
//@Access Private (needs both an access token and Admin permissions)
export const updateProduct = asyncHandler(async(req,res) =>{
    const updatedProduct = await updateProductService(req.params,req.body);
    res.status(200).json({
        message : "Here is the information of the updated product : ",
        updatedProduct : updatedProduct
    })
})

//@Desc Delete a specific product
//@Route DELETE /api/v1/products/:productId
//@Access Private (needs both an access token and Admin permissions)
export const deleteProduct = asyncHandler(async(req,res) =>{
    await deleteProductService(req.params);
    res.status(200).json({
        message : "The product has been deleted successfully"
    });
})


//@Desc Delete all the products of a specific subcategory
//@Route DELETE /api/v1/subCategories/:subcategoryId/products
//@Access Private (needs both an access token and Admin permissions)
export const deleteProducts = asyncHandler(async(req,res)=>{
    await deleteProductsService(req.params);
    res.status(200).json({
        message : "All the products of this subcategory have beem removed successfully"
    });
})

//@Desc Get a specific product
//@Route GET /api/v1/products/:productId
//@Access Private (needs an access token)
export const getProduct = asyncHandler(async(req,res) =>{
    const productFound = await getProductService(req.params);
    res.status(200).json({
        message : "Here is the product and its information : ",
        productFound: productFound
    })
})


//@Desc Delete all of the products
//@Route DELETE /api/v1/products
//@Access Private (needs both an access token and Admin only permissions)
export const deleteAllProducts = asyncHandler(async(req,res) =>{
    await deleteAllProductsService();
    res.status(200).json({
        message : "All the products have been removed successfully"
    })
})


//@Desc Get all the products of a specific supplier
//@Route GET /api/v1/suppliers/:supplierId/products
//@Access Private (needs both an access token and Admin permissions)
export const getSupplierProducts = asyncHandler(async(req,res) =>{
    const products = await getSupplierProductsService(req.params);
    res.status(200).json({
        message : "Here are all the products supplied by this supplier : ",
        products : products 
    });
})