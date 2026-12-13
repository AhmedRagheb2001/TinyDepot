import asyncHandler from "express-async-handler";
import {createInventoryService,getAllInventoriesService,
    getInventoryService,getProductInventoriesService,
    getWarehouseInventoriesService,updateInventoryService,
    deleteInventoryService,deleteProductInventoriesService,
    deleteWarehouseInventoriesService,deleteAllInventoriesService
} from "../Services/inventoryServices.mjs";
//@Desc Create a new inventory of a specific product in a specific warehouse
//@Route POST /api/v1/products/:productId/warehouses/:warehouseId/inventories
//@Access Private (needs both an acccess token and Admin or warehouse manager permissions)
export const createInventory = asyncHandler (async(req,res) =>{
    const newInventory = await createInventoryService(req.params,req.body);
    res.status(201).json({
        message : "The inventory has been created successfully and here is its information : ",
        newInventory : newInventory
    });
})

//@Desc Get all of the inventories 
//@Route GET /api/v1/inventories
//@Access Private(needs both an access token and Admin permissions)
export const getAllInventories = asyncHandler(async(req,res) =>{
    const allInventories = await getAllInventoriesService();
    res.status(200).json({
        message : "Here are all the inventories : ",
        allInventories : allInventories
    });
})

//@Desc get a specific inventory
//@Route GET /api/v1/inventories/:inventoryId
//@Access Route (needs both an access token and Admin or warehouse manager permissions)
export const getInventory = asyncHandler (async(req,res) =>{
    const inventoryFound = await getInventoryService(req.params);
    res.status(200).json({
        message : "Here is the inventory and its information : ",
        inventoryFound : inventoryFound
    });
})


//@Desc Get all the inventories of a specific product
//@Route GET /api/v1/products/:productId/inventories
//@Access Private (needs an access token)
export const getProductInventories = asyncHandler(async(req,res)=>{
    const inventories = await getProductInventoriesService(req.params);
    res.status(200).json({
        message : "Here are all the inventories of this product : ",
        inventories : inventories
    });
})

//@Desc Get all the inventories of a specific warehouse 
//@Route GET /api/v1/warehouses/:warehouseId/inventories
//@Access Private (needs both an access token and Admin permissions or warehouse permissions)
export const getWarehouseInventories = asyncHandler(async(req,res)=>{
    const inventories = await getWarehouseInventoriesService(req.params);
    res.status(200).json({
        message : "Here are all the inventories in this warehouse : ",
        inventories : inventories
    });
})



//@Desc Update a specific inventory
//@Route PATCH /api/v1/inventories/:inventoryId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const updateInventory = asyncHandler(async(req,res) =>{
    const updatedInventory = await updateInventoryService(req.params,req.body);
    res.status(200).json({
        message : "The inventory has been updated successfully and here is its information : ",
        updatedInventory : updatedInventory
    });
})


//@Desc Delete a specific inventory
//@Route DELETE /api/v1/inventories/:inventoryId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventory = asyncHandler(async(req,res)=>{
    await deleteInventoryService(req.params);
    res.status(200).json({
        message : "The inventory has been removed successfully"
    });
})


//@Desc Delete all the inventories of a specific product
//@Route DELETE /api/v1/products/:productId/inventories
//@Access Private (needs both an access token and Admin permissions)
export const deleteProductInventories = asyncHandler(async(req,res) =>{
    await deleteProductInventoriesService(req.params);
    res.status(200).json({
        message : "All the inventories of this product have been removed successfully"
    });
})



//@Desc Delete all the inventories in a specific warehouse
//@Route DELETE /api/v1/warehouses/:warehouseId/inventories
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteWarehouseInventories = asyncHandler(async(req,res)=>{
    await deleteWarehouseInventoriesService(req.params);
    res.status(200).json({
        message : "All the inventories in this warehouse have been removed successfully"
    })
})



//@Desc Delete all of the inventories
//@Route DELETE /api/v1/inventories
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllInventories = asyncHandler(async(req,res)=>{
    await deleteAllInventoriesService();
    res.status(200).json({
        message : "All of the inventories have been deleted successfully"
    });
})