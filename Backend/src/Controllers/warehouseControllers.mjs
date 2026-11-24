import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc create new warehouse
//@Route POST /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const createWarehouse = asyncHandler(async(req,res) =>{
    const {name, address,phone} = req.body;
    if(!name || !address)
    {
        res.status(400);
        throw new Error("Please enter the name and the address of the warehouse");
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            name : name
        }
    });
    if(warehouseFound)
    {
        res.status(409);
        throw new Error("This name already exists")
    }
    const newWarehouse = await prisma.warehouse.create({
        data :{
            name ,
            address,
            phone
        },
        select : {
            id : true,
            name : true,
            address : true,
            phone : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(201).json({
        message : "The warehouse has been added successfully and here is its information : ",
        newWarehouse : newWarehouse
    });
})

//@Desc Get all the warehouses of the business 
//@Route GET /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const getAllWarehouses = asyncHandler(async(req,res) =>{
    const allWarehouses = await prisma.warehouse.findMany({
        select : {
            id : true,
            name : true,
            address : true,
            phone : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "Here are all the warehouses : ",
        allWarehouses : allWarehouses
    });
})

//@Desc Get a specific warehouse 
//@Route GET /api/v1/warehouses/:warehouseId
//@Access Private (needs only an access token)
export const getWarehouse = asyncHandler(async(req,res) =>{
    const {warehouseId} = req.params;
    if(!warehouseId)
    {
        res.status(400);
        throw new Error("Please enter the warehouse id")
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        },
        select : {
            id : true,
            name : true,
            address : true,
            phone : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "Here is the information of the warehouse : ",
        warehouseFound : warehouseFound
    });
})

//@Desc Update a specific warehouse
//@Route PATCH /api/v1/warehouses/:warehouseId
//@Access Private (needs both an access token and Admin permissions)
export const updateWarehouse = asyncHandler(async(req,res) =>{
    const {warehouseId} = req.params;
    const {name,address,phone} = req.body;
    if(!warehouseId)
    {
        res.status(400);
        throw new Error("Please enter the warehouse ID")
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        res.status(404);
        throw new Error("This warehouse is not found")
    }
    const updatedWarehouse = await prisma.warehouse.update({
        where : {
            id : warehouseId
        },
        data :{
            name : name ,
            address : address ,
            phone : phone
        },
        select :{
            id : true,
            name : true,
            address : true,
            phone : true,
            createdAt : true,
            updatedAt : true
        }
    });
    res.status(200).json({
        message : "The warehouse has been updated successfully and here is its new information : ",
        updatedWarehouse : updatedWarehouse
    });
})

//@Desc Delete a specific warehouse
//@Route DELETE /api/v1/warehouses/:warehouseId
//@Access Private (needs both an access token and Admin permissions)
export const deleteWarehouse = asyncHandler(async(req,res) =>{
    const {warehouseId} = req.params;
    if(!warehouseId)
    {
        res.status(400);
        throw new Error("Please enter the warehouse ID")
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        res.status(404);
        throw new Error("This warehouse is not found")
    }
    await prisma.warehouse.delete({
        where : {
            id : warehouseId
        }
    });
    res.status(200).json({
        message : "This warehouse has been deleted successfully"
    });
})

//@Desc Delete All the warehouses
//@Route DELETE /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllWarehouses = asyncHandler(async(req,res) =>{
    await prisma.warehouse.deleteMany();
    res.status(200).json({
        message : "All the warehouses have been removed successfully"
    });
})