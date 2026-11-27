import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc Get all Suppliers
//@Route GET /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const getAllSuppliers = asyncHandler(async(req,res) =>{
    const allSuppliers = await prisma.supplier.findMany({
        select : {
            id : true,
            name : true,
            phone : true,
            email : true,
            address : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "Here are all the suppliers : ",
        allSuppliers : allSuppliers
    });
})

//@Desc Get a specific supplier
//@Route GET /api/v1/suppliers/:supplierId
//@Access Private(needs an access token only)
export const getSupplier = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
    if(!supplierId)
    {
        res.status(400);
        throw new Error("Please enter the supplier ID");
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        },
        select : {
            id : true,
            name : true,
            phone : true,
            email : true,
            address : true,
            createdAt : true,
            updatedAt : true
        }
    });
    if(!supplierFound)
    {
        res.status(404);
        throw new Error("This supplier is not found");
    }
    res.status(200).json({
        message :"Here is the information of the supplier : ",
        supplierFound : supplierFound
    });
})

//@Desc Add a new supplier
//@Route POST /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const createSupplier = asyncHandler(async(req,res) =>{
    const {name, phone, email, address} = req.body;
    if (!name || !email)
    {
        res.status(400);
        throw new Error("Please enter the name and email of the supplier");
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            email : email
        }
    });
    if(supplierFound)
    {
        res.status(409);
        throw new Error("This email already exists");
    }
    const newSupplier = await prisma.supplier.create({
        data : {
            name : name,
            phone : phone,
            email : email,
            address : address
        },
        select : {
            id : true,
            name : true,
            phone : true,
            email : true,
            address : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "The new supplier has been added successfully, and here is his information : ",
        newSupplier : newSupplier
    });
})

//@Desc Update a specific supplier 
//@Route PATCH /api/v1/suppliers/:supplierId
//@Access Private (needs both an access token and Admin permissions)
export const updateSupplier = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
    const {name,phone,email,address} = req.body;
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
    const updatedSupplier = await prisma.supplier.update({
        where : {
            id : supplierId
        },
        data : {
            name : name,
            phone : phone,
            email : email ,
            address : address
        },
        select : {
            id : true,
            name : true,
            phone : true,
            email : true,
            address : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "The supplier has been modified successfully , and here is his new information : ",
        updatedSupplier : updatedSupplier
    });
})

//@Desc Delete all of the suppliers
//@Route DELETE /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllSuppliers = asyncHandler(async(req,res) =>{
    await prisma.supplier.deleteMany();
    res.status(200).json({
        message : "All the suppliers have been removed successfully"
    });
})

//@Desc Delete a specific supplier
//@Route DELETE /api/v1/suppliers/:supplierId
//@Access Private (needs both an access token and Admin permissions)
export const deleteSupplier = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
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
    await prisma.supplier.delete({
        where : {
            id : supplierId
        }
    });
    res.status(200).json({
        message : "The supplier has been removed successfully"
    })
})

