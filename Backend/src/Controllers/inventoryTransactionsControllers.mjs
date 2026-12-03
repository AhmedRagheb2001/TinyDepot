import prisma from "../Config/prisma.mjs";
import asyncHandler from "express-async-handler";

//@Desc Create a new Inventory Transaction 
//@Route POST /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Staff permissions)
export const createInventoryTransaction = asyncHandler(async(req,res)=>{
    const {inventoryId} = req.params;
    const {transactionType } = req.body;
    const quantity = Number(req.body.quantity);
    let result;
    if(!transactionType || !quantity)
    {
        res.status(400);
        throw new Error ("Please enter the transaction type and the quantity");
    }

    if(quantity <=0)
    {
        res.status(400);
        throw new Error("The quantity should be greater than 0");
    }
    if(!inventoryId)
    {
        res.status(400);
        throw new Error("Please enter the inventory ID");
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        res.status(404);
        throw new Error("This inventory is not found");
    }
    if(transactionType === "STOCK_IN")
    {
        result = Number(inventoryFound.quantity)+ quantity;
    }
    else if (transactionType === "STOCK_OUT")
    {
        result = Number(inventoryFound.quantity) - quantity;
    }
    else if(transactionType === "TRANSFER")
    {
        result = Number(inventoryFound.quantity) - quantity;
    }
    else{
        res.status(400);
        throw new Error("Please enter a valid transaction type");
    }
    await prisma.inventory.update({
            where : {
                id : inventoryId
            },
            data : {
                quantity : result
            }
        })
    const newInventoryTransaction = await prisma.inventoryTransaction.create({
        data : {
            transactionType: transactionType,
            quantity : quantity,
            inventoryId : inventoryId
        },
        select : {
            id : true ,
            transactionType : true,
            quantity : true,
            createdAt : true,
            updatedAt : true,
            inventory : {
                select : {
                    quantity : true,
                    product : {
                        select : {
                            name : true
                        }
                    },
                    warehouse : {
                        select : {
                            name : true
                        }
                    }
                }
            }
        }
    });
    res.status(201).json({
        message : "This inventory Transaction has been created successfully, and here is its information : ",
        newInventoryTransaction : newInventoryTransaction
    });
})


//@Desc Get all the inventory transactions of a specific inventory
//@Route GET /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const getInventoryTransactions = asyncHandler(async(req,res)=>{
    const {inventoryId} = req.params;
    if(!inventoryId)
    {
        res.status(400);
        throw new Error("Please enter the inventory ID");
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        res.status(404);
        throw new Error("This inventory is not found");
    }
    const inventoryTransactions = await prisma.inventoryTransaction.findMany({
        where : {
            inventoryId : inventoryId
        },
        select : {
            id : true,
            transactionType : true,
            quantity : true,
            createdAt : true,
            updatedAt : true,
            inventory : {
                select : {
                    quantity : true,
                    product : {
                        select : {
                            name : true
                        }
                    },
                    warehouse : {
                        select : {
                            name : true
                        }
                    }
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all the inventory transactions of this inventory : ",
        inventoryTransactions : inventoryTransactions
    });
})


//@Desc Get all of the inventory transactions
//@Route GET /api/v1/inventoryTransactions
//@Access Private (needs both an access token and Admin permissions)
export const getAllInventoryTransactions= asyncHandler(async(req,res) =>{
    const allInventoryTransactions = await prisma.inventoryTransaction.findMany({
        select :{
            id : true,
            transactionType : true,
            quantity : true,
            createdAt : true,
            updatedAt : true,
            inventory : {
                select :{
                    quantity : true,
                    product : {
                        select : {
                            name : true
                        }
                    },
                    warehouse : {
                        select : {
                            name : true
                        }
                    }
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all the inventory transactions : ",
        allInventoryTransactions : allInventoryTransactions
    });
})

//@Desc Get a specific inventory transaction
//@Route GET /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const getInventoryTransaction = asyncHandler(async(req,res) =>{
    const {inventoryTransactionId} = req.params;
    if(!inventoryTransactionId)
    {
        res.status(400);
        throw new Error("Please enter the inventory transaction ID");
    }
    const inventoryTransactionFound = await prisma.inventoryTransaction.findUnique({
        where : {
            id : inventoryTransactionId
        },
        select : {
            id : true,
            transactionType : true,
            quantity : true,
            createdAt : true,
            updatedAt : true,
            inventory : {
                select : {
                    quantity : true,
                    product : {
                        select : {
                            name : true
                        }
                    },
                    warehouse : {
                        select : {
                            name : true
                        }
                    }
                }
            }
        }
    });
    if(!inventoryTransactionFound)
    {
        res.status(404);
        throw new Error("This inventory transaction is not found");
    }
    res.status(200).json({
        message : "Here is the inventory transaction, and its information : ",
        inventoryTransactionFound : inventoryTransactionFound
    });
})


//@Desc Update a specific Inventory Transaction
//@Route PATCH /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const updateInventoryTransaction = asyncHandler(async(req,res)=>{
    const {inventoryTransactionId} = req.params;
    const {transactionType, quantity} = req.body;
    if(!inventoryTransactionId){
        res.status(400);
        throw new Error("Please enter the inventory transaction ID");
    }
    const inventoryTransactionFound = await prisma.inventoryTransaction.findUnique({
        where : {
            id : inventoryTransactionId
        }
    });
    if(!inventoryTransactionFound)
    {
        res.status(404);
        throw new Error("This inventory Transaction is not found");
    }
    const inventoryId = inventoryTransactionFound.inventoryId;
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        res.status(404);
        throw new Error("This inventory is not found");
    }
    let result = Number(inventoryFound.quantity);
        if(transactionType === "STOCK_IN")
        {
            if(quantity)
            {
                result =result + quantity - Number(inventoryTransactionFound.quantity);
            }
        }
        else if (transactionType === "STOCK_OUT"){
            if(quantity)
            {
                result =  result -quantity- Number(inventoryTransactionFound.quantity);
            }
        }
        else if(transactionType === "TRANSFER")
        {
            if(quantity)
            {
                result =  result -quantity- Number(inventoryTransactionFound.quantity);
            }
        }
        else{
            res.status(400);
            throw new Error("Please enter a valid transaction type (STOCK_IN,STOCK_OUT,TRANSFER)");
        }
    const updatedInventoryTransaction = await prisma.inventoryTransaction.update({
        where:{
            id : inventoryTransactionId
        },
        data : {
            transactionType : transactionType,
            quantity : quantity
        },
        select : {
            id : true,
            transactionType : true,
            quantity : true,
            createdAt : true,
            updatedAt : true,
            inventory : {
                select : {
                    quantity : true,
                    product : {
                        select : {
                            name : true
                        }
                    },
                    warehouse : {
                        select : {
                            name : true
                        }
                    }
                }
            }
        }
    });

    await prisma.inventory.update({
        where : {
            id : inventoryId
        },
        data : {
            quantity : result
        }
    });

    res.status(200).json({
        message : "This inventory transaction has been updated successgully, and here is its new information : ",
        updatedInventoryTransaction : updatedInventoryTransaction
    });

})


//@Desc Delete all of the inventory transactions
//@Route DELETE /api/v1/inventoryTransactions
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllInventoryTransactions = asyncHandler(async(req,res) =>{
    await prisma.inventoryTransaction.deleteMany();
    res.status(200).json({
        message : "All the inventory transactions have been removed successfully"
    });
})


//@Desc Delete a specific inventory transaction
//@Route DELETE /api/v1/inventoryTransactions/:inventoryTransactionId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventoryTransaction = asyncHandler(async(req,res) =>{
    const {inventoryTransactionId} = req.params;
    if(!inventoryTransactionId)
    {
        res.status(400);
        throw new Error("Please enter the inventory transaction ID");
    }
    const inventoryTransactionFound = await prisma.inventoryTransaction.findUnique({
        where : {
            id : inventoryTransactionId
        }
    });
    if(!inventoryTransactionFound)
    {
        res.status(404);
        throw new Error("This inventory transaction is not found");
    }
    await prisma.inventoryTransaction.delete({
        where : {
            id  : inventoryTransactionId
        }
    });
    res.status(200).json({
        message : "This inventory transaction has been removed successfully"
    });
})


//@Desc Delete all of the inventory transactions of a specific inventory
//@Route DELETE /api/v1/inventories/:inventoryId/inventoryTransactions
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventoryTransactions = asyncHandler(async(req,res) =>{
    const {inventoryId} = req.params;
    if(!inventoryId)
    {
        res.status(400);
        throw new Error("Please enter the inventory ID");
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        res.status(404);
        throw new Error("This inventory is not found");
    }
    await prisma.inventoryTransactions.deleteMany({
        where : {
            inventoryId : inventoryId
        }
    });
    res.status(200).json({
        message : "All the inventory transactions of this inventory have been removed successfully"
    });
})