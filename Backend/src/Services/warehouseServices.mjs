import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

//This is a service to create a new Warehouse
export const createWarehouseService= async (body) =>{
    const {name,address,phone} = body;
    if(!name || !address)
    {
        throw new AppError("Please enter the name and the address of the warehouse",400);
    }
    const nameFound = await prisma.warehouse.findUnique({
        where : {
            name : name,

        }
    });
    if(nameFound)
    {
        throw new AppError("This name already exists",409)
    }
    const phoneFound = await prisma.warehouse.findUnique({
        where : {
            phone : phone,
        }
    });
    if(phoneFound)
    {
        throw new AppError("This phone already exists",409);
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
    return newWarehouse;
}


//This is a service to get all of the Warehouses
export const getAllWarehousesService = async()=>{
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
    return allWarehouses;
}


//This is a service to get a specific Warehouse
export const getWarehouseService = async(params) =>{
    const {warehouseId} = params;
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
    return warehouseFound;
}


//This is a service to update a specific Warehouse
export const updateWarehouseService = async(params,body)=>{
    const {warehouseId}= params;
    const {name,address,phone} = body;
    if(!warehouseId)
    {
        throw new AppError("Please enter the warehouse ID",400);
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        throw new AppError("This warehouse is not found",404);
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
    return updatedWarehouse;
}



//This is a service to delete a specific Warehouse
export const deleteWarehouseService = async(params) =>{
    const {warehouseId} = params;
    if(!warehouseId)
    {
        res.status(400);
        throw new AppError("Please enter the warehouse ID",400);
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        throw new AppError("This warehouse is not found",404);
    }
    await prisma.warehouse.delete({
        where : {
            id : warehouseId
        }
    });
}



//This is a service to delete all of the warehouses
export const deleteAllWarehousesService = async() =>{
    await prisma.warehouse.deleteMany();
}