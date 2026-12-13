import asyncHandler from "express-async-handler";
import {createInventoryTransactionService,getInventoryTransactionsService,
    getAllInventoryTransactionsService,getInventoryTransactionService,
    updateInventoryTransactionService,deleteAllInventoryTransactionsService,
    deleteInventoryTransactionService,deleteInventoryTransactionsService
}  from "../Services/inventoryTransactionsServices.mjs";

//@Desc Create a new Inventory Transaction 
//@Route POST /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Staff permissions)
export const createInventoryTransaction = asyncHandler(async(req,res)=>{
    const newInventoryTransaction = await createInventoryTransactionService(req.params,req.body);
    res.status(201).json({
        message : "This inventory Transaction has been created successfully, and here is its information : ",
        newInventoryTransaction : newInventoryTransaction
    });
})


//@Desc Get all the inventory transactions of a specific inventory
//@Route GET /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const getInventoryTransactions = asyncHandler(async(req,res)=>{
    const inventoryTransactions = await getInventoryTransactionsService(req.params);
    res.status(200).json({
        message : "Here are all the inventory transactions of this inventory : ",
        inventoryTransactions : inventoryTransactions
    });
})


//@Desc Get all of the inventory transactions
//@Route GET /api/v1/inventoryTransactions
//@Access Private (needs both an access token and Admin permissions)
export const getAllInventoryTransactions= asyncHandler(async(req,res) =>{
    const allInventoryTransactions = await getAllInventoryTransactionsService();
    res.status(200).json({
        message : "Here are all the inventory transactions : ",
        allInventoryTransactions : allInventoryTransactions
    });
})

//@Desc Get a specific inventory transaction
//@Route GET /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const getInventoryTransaction = asyncHandler(async(req,res) =>{
    const inventoryTransactionFound = await getInventoryTransactionService(req.params);
    res.status(200).json({
        message : "Here is the inventory transaction, and its information : ",
        inventoryTransactionFound : inventoryTransactionFound
    });
})


//@Desc Update a specific Inventory Transaction
//@Route PATCH /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const updateInventoryTransaction = asyncHandler(async(req,res)=>{
    const updatedInventoryTransaction = await updateInventoryTransactionService(req.params,req.body);
    res.status(200).json({
        message : "This inventory transaction has been updated successgully, and here is its new information : ",
        updatedInventoryTransaction : updatedInventoryTransaction
    });

})


//@Desc Delete all of the inventory transactions
//@Route DELETE /api/v1/inventoryTransactions
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllInventoryTransactions = asyncHandler(async(req,res) =>{
    await deleteAllInventoryTransactionsService();
    res.status(200).json({
        message : "All the inventory transactions have been removed successfully"
    });
})


//@Desc Delete a specific inventory transaction
//@Route DELETE /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventoryTransaction = asyncHandler(async(req,res) =>{
    await deleteInventoryTransactionService (req.params);
    res.status(200).json({
        message : "This inventory transaction has been removed successfully"
    });
})


//@Desc Delete all of the inventory transactions of a specific inventory
//@Route DELETE /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventoryTransactions = asyncHandler(async(req,res) =>{
    await deleteInventoryTransactionsService(req.params);
    res.status(200).json({
        message : "All the inventory transactions of this inventory have been removed successfully"
    });
})