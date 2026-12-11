import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

//This is a service to get all of the suppliers
export const getAllSuppliersService = async() =>{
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
    return allSuppliers;
}



//This is a service to get a specific supplier
export const getSupplierService = async(params) =>{
    const {supplierId} = params;
    if(!supplierId)
    {
        throw new AppError("Please enter the supplier ID",400);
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
        throw new AppError("This supplier is not found",404);
    }
    return supplierFound;
}


//This is a service to create a new supplier 
export const createSupplierService = async(body) =>{
    const {name,phone,email,address} = body;
    if (!name || !email)
    {
        throw new AppError("Please enter the name and email of the supplier",400);
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            email : email
        }
    });
    if(supplierFound)
    {
        throw new AppError("This email already exists",409);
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
    return newSupplier;
}



//This is a service to update a specific supplier
export const updateSupplierService = async(params,body) =>{
    const {supplierId} = params;
    const {name,phone,email,address} = body;
    if(!supplierId)
    {
        throw new AppError("Please enter the supplier ID",400);
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        throw new AppError("This supplier is not found",404);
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
    return updatedSupplier;
}



//This is a service to delete all of the suppliers
export const deleteAllSuppliersService = async()=>{
    await prisma.supplier.deleteMany();
}


//This is a service to delete a specific supplier 
export const deleteSupplierService = async(params) =>{
    const {supplierId} = params;
    if(!supplierId)
    {
        throw new AppError("Please enter the supplier ID",400);
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        throw new AppError("This supplier is not found",404);
    }
    await prisma.supplier.delete({
        where : {
            id : supplierId
        }
    });
}