import asyncHandler from "express-async-handler";
import {createWarehouseService,getAllWarehousesService,
    getWarehouseService,updateWarehouseService,deleteWarehouseService,
    deleteAllWarehousesService
} from "../Services/warehouseServices.mjs";

//@Desc create new warehouse
//@Route POST /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const createWarehouse = asyncHandler(async(req,res) =>{
    const newWarehouse = await createWarehouseService(req.body);
    res.status(201).json({
        message : "The warehouse has been added successfully and here is its information : ",
        newWarehouse : newWarehouse
    });
})

//@Desc Get all the warehouses of the business 
//@Route GET /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const getAllWarehouses = asyncHandler(async(req,res) =>{
    const allWarehouses = await getAllWarehousesService();
    res.status(200).json({
        message : "Here are all the warehouses : ",
        allWarehouses : allWarehouses
    });
})

//@Desc Get a specific warehouse 
//@Route GET /api/v1/warehouses/:warehouseId
//@Access Private (needs only an access token)
export const getWarehouse = asyncHandler(async(req,res) =>{
    const warehouseFound = await getWarehouseService(req.params);
    res.status(200).json({
        message : "Here is the information of the warehouse : ",
        warehouseFound : warehouseFound
    });
})

//@Desc Update a specific warehouse
//@Route PATCH /api/v1/warehouses/:warehouseId
//@Access Private (needs both an access token and Admin permissions)
export const updateWarehouse = asyncHandler(async(req,res) =>{
    const updatedWarehouse = await updateWarehouseService(req.params,req.body)
    res.status(200).json({
        message : "The warehouse has been updated successfully and here is its new information : ",
        updatedWarehouse : updatedWarehouse
    });
})

//@Desc Delete a specific warehouse
//@Route DELETE /api/v1/warehouses/:warehouseId
//@Access Private (needs both an access token and Admin permissions)
export const deleteWarehouse = asyncHandler(async(req,res) =>{
    await deleteWarehouseService(req.params);
    res.status(200).json({
        message : "This warehouse has been deleted successfully"
    });
})

//@Desc Delete All the warehouses
//@Route DELETE /api/v1/warehouses
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllWarehouses = asyncHandler(async(req,res) =>{
    await deleteAllWarehousesService();
    res.status(200).json({
        message : "All the warehouses have been removed successfully"
    });
})