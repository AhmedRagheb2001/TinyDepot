import prisma from "../Config/prisma.mjs";
import AppError from "../Utils/appError.mjs";


//This is a service to create a new inventory
export const createInventoryService = async(params,body)=>{
    const {productId,warehouseId} =params;
    const quantity = Number(body.quantity);
    const threshold = Number(body.threshold);
    if(!productId || !warehouseId)
    {
        throw new AppError("Please enter the product ID and warehouse ID",400)
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404)
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        throw new AppError("This warehouse is not found",404)
    }
    const newInventory = await prisma.inventory.create({
        data : {
            quantity : quantity,
            threshold : threshold,
            productId : productId,
            warehouseId : warehouseId
        },
        select : {
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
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
    });
    return newInventory;
}



//This is a service to get all of the inventories 
export const getAllInventoriesService = async() =>{
    const allInventories = await prisma.inventory.findMany({
        select : {
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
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
    });
    return allInventories;
}



//This is a service to get a specific inventory
export const getInventoryService = async(params) =>{
    const {inventoryId} = params;
    if(!inventoryId)
    {
        throw new AppError("Please enter the inventory ID",400)
    }
    const inventoryFound = await prisma.inventory.findUnique({
        where : {
            id : inventoryId
        },
        select :{
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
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
    });
    return inventoryFound;
}



//This is a service to get all the inventories of a specific product
export const getProductInventoriesService = async(params) =>{
    const {productId} = params;
    if(!productId)
    {
        throw new AppError("Please enter the product ID",400);
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404);
    }
    const inventories = await prisma.inventory.findMany({
        where : {
            productId : productId
        },
        select : {
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
            product : {
                select :{
                    name : true
                }
            },
            warehouse : {
                select : {
                    name : true
                }
            }
        }
    });
    return inventories
}



//This is a service to get all of the inventories in a specific warehouse
export const getWarehouseInventoriesService = async(params) =>{
    const {warehouseId} = params;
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
    const inventories = await prisma.inventory.findMany({
        where : {
            warehouseId : warehouseId
        },
        select : {
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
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
    });
    return inventories;
}


//This is a service to update a specific inventory
export const updateInventoryService = async(params,body)=>{
    const {inventoryId} = params;
    const {quantity,threshold} = body;
    if(quantity <0)
    {
        throw new AppError("The quantity cannot  negative",400);
    }
    if(threshold <0)
    {
        throw new AppError("The threshold cannot be negative",400);
    }
    if(!inventoryId)
    {
        throw new AppError("PLease enter the inventory ID",400);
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
    const updatedInventory = await prisma.inventory.update({
        where : {
            id : inventoryId
        },
        data : {
            quantity : quantity,
            threshold : threshold
        },
        select : {
            id : true,
            quantity : true,
            threshold : true,
            createdAt : true,
            updatedAt : true,
            product : {
                select : {
                    name : true
                }
            },
            warehouse : {
                select : {
                    name  : true
                }
            }
        }
    });
    return updatedInventory;
}



//This is a service to delete a specific inventory
export const deleteInventoryService = async(params) =>{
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
    await prisma.inventory.delete({
        where : {
            id : inventoryId
        }
    });
}




//This is a service to delete all the inventories of a specific product
export const deleteProductInventoriesService = async(params) =>{
    const {productId} = params;
    if(!productId)
    {
        throw new AppError("Please enter the product ID",400);
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        throw new AppError("This product is not found",404);
    }
    await prisma.inventory.deleteMany({
        where : {
            productId : productId
        }
    });
}



//This is a service to delete all of the inventories in a specific warehouse
export const deleteWarehouseInventoriesService = async(params)=>{
    const {warehouseId} = params;
    if(!warehouseId)
    {
        throw new AppError("PLease enter the warehouse ID",400);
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
    await prisma.inventory.deleteMany({
        where :{
            warehouseId : warehouseId
        }
    });
}


//This is a service to delete all of the inventories
export const deleteAllInventoriesService= async()=>{
    await prisma.inventory.deleteMany();
}