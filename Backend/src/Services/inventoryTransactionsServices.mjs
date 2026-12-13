import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";

//This needs a review 
//This is a service to create a new inventory transaction
export const createInventoryTransactionService = async(params,body) =>{
    const {inventoryId} = params;
    const {transactionType} = body;
    const quantity = Number(body.quantity);
    let result;
    if(!transactionType || !quantity)
    {
        throw new AppError ("Please enter the transaction type and the quantity",400);
    }

    if(quantity <=0)
    {
        throw new AppError("The quantity should be greater than 0",400);
    }
    if(!inventoryId)
    {
        throw new AppError("Please enter the inventory ID",400);
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        throw new AppError("This inventory is not found",404);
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
        throw new Error("Please enter a valid transaction type",400);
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
    return newInventoryTransaction;
}




//This is a service to get all the inventory transactions of a specific inventory
export const getInventoryTransactionsService = async(params) =>{
    const {inventoryId} = params;
    if(!inventoryId)
    {
        throw new AppError("Please enter the inventory ID",400);
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        throw new AppError("This inventory is not found",404);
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
    return inventoryTransactions;
}



//This is a service to get all of the inventory transactions
export const getAllInventoryTransactionsService = async ()=>{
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
    return allInventoryTransactions;
}



//This is a service to get a specific inventory transaction 
export const getInventoryTransactionService = async(params)=>{
    const {inventoryTransactionId} = params;
    if(!inventoryTransactionId)
    {
        throw new AppError("Please enter the inventory transaction ID",400);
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
        throw new AppError("This inventory transaction is not found",404);
    }
    return inventoryTransactionFound;
}


//This is a service to update a specific inventory transaction 
export const updateInventoryTransactionService = async(params,body) =>{
    const {inventoryTransactionId} = params;
    const {transactionType,quantity} = body;
    if(!inventoryTransactionId){
        throw new AppError("Please enter the inventory transaction ID",400);
    }
    const inventoryTransactionFound = await prisma.inventoryTransaction.findUnique({
        where : {
            id : inventoryTransactionId
        }
    });
    if(!inventoryTransactionFound)
    {
        throw new AppError("This inventory Transaction is not found",404);
    }
    const inventoryId = inventoryTransactionFound.inventoryId;
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        throw new AppError("This inventory is not found",404);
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
            throw new AppError("Please enter a valid transaction type (STOCK_IN,STOCK_OUT,TRANSFER)",400);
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
    return updatedInventoryTransaction;
}




//This is a service to delete all of the inventory transactions
export const deleteAllInventoryTransactionsService = async()=>{
    await prisma.inventoryTransaction.deleteMany();
}



//This is a service to delete a specific inventory transaction
export const deleteInventoryTransactionService = async(params) =>{
    const {inventoryTransactionId} = params;
    if(!inventoryTransactionId)
    {
        throw new AppError("Please enter the inventory transaction ID",400);
    }
    const inventoryTransactionFound = await prisma.inventoryTransaction.findUnique({
        where : {
            id : inventoryTransactionId
        }
    });
    if(!inventoryTransactionFound)
    {
        throw new AppError("This inventory transaction is not found",404);
    }
    await prisma.inventoryTransaction.delete({
        where : {
            id  : inventoryTransactionId
        }
    });
}



//This is a service to delete all the inventory transactions of a specific inventory
export const deleteInventoryTransactionsService = async(params) =>{
    const {inventoryId} = params;
    if(!inventoryId)
    {
        throw new AppError("Please enter the inventory ID",400);
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        }
    });
    if(!inventoryFound)
    {
        throw new AppError("This inventory is not found",404);
    }
    await prisma.inventoryTransactions.deleteMany({
        where : {
            inventoryId : inventoryId
        }
    });
}