import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc Create a new inventory of a specific product in a specific warehouse
//@Route POST /api/v1/products/:productId/warehouses/:warehouseId/inventories
//@Access Private (needs both an acccess token and Admin or warehouse manager permissions)
export const createInventory = asyncHandler (async(req,res) =>{
    const {productId,warehouseId} = req.params;
    // const {quantity,threshold} = req.body;
    const quantity = Number(req.body.quantity);
    const threshold = Number(req.body.threshold);
    if(!productId || !warehouseId)
    {
        res.status(400);
        throw new Error("Please enter the product ID and warehouse ID")
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        res.status(404);
        throw new Error("This product is not found")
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
    res.status(201).json({
        message : "The inventory has been created successfully and here is its information : ",
        newInventory : newInventory
    });
})

//@Desc Get all of the inventories 
//@Route GET /api/v1/inventories
//@Access Private(needs both an access token and Admin permissions)
export const getAllInventories = asyncHandler(async(req,res) =>{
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
    res.status(200).json({
        message : "Here are all the inventories : ",
        allInventories : allInventories
    });
})

//@Desc get a specific inventory
//@Route GET /api/v1/inventories/:inventoryId
//@Access Route (needs both an access token and Admin or warehouse manager permissions)
export const getInventory = asyncHandler (async(req,res) =>{
    const {inventoryId} = req.params;
    if(!inventoryId)
    {
        res.status(400);
        throw new Error("Please enter the inventory ID")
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
    res.status(200).json({
        message : "Here is the inventory and its information : ",
        inventoryFound : inventoryFound
    });
})


//@Desc Get all the inventories of a specific product
//@Route GET /api/v1/products/:productId/inventories
//@Access Private (needs an access token)
export const getProductInventories = asyncHandler(async(req,res)=>{
    const {productId} = req.params;
    if(!productId)
    {
        res.status(400);
        throw new Error("Please enter the product ID");
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        res.status(404);
        throw new Error("This product is not found");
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
    res.status(200).json({
        message : "Here are all the inventories of this product : ",
        inventories : inventories
    });
})

//@Desc Get all the inventories of a specific warehouse 
//@Route GET /api/v1/warehouses/:warehouseId/inventories
//@Access Private (needs both an access token and Admin permissions or warehouse permissions)
export const getWarehouseInventories = asyncHandler(async(req,res)=>{
    const {warehouseId} = req.params;
    if(!warehouseId)
    {
        res.status(400);
        throw new Error("Please enter the warehouse ID");
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        res.status(404);
        throw new Error("This warehouse is not found");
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
    res.status(200).json({
        message : "Here are all the inventories in this warehouse : ",
        inventories : inventories
    });
})



//@Desc Update a specific inventory
//@Route PATCH /api/v1/inventories/:inventoryId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const updateInventory = asyncHandler(async(req,res) =>{
    const {inventoryId} = req.params;
    const {quantity,threshold}= req.body;
    if(quantity <0)
    {
        res.status(400);
        throw new Error("The quantity cannot  negative");
    }
    if(threshold <0)
    {
        res.status(400);
        throw new Error("The threshold cannot be negative");
    }
    if(!inventoryId)
    {
        res.status(400);
        throw new Error("PLease enter the inventory ID");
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
    res.status(200).json({
        message : "The inventory has been updated successfully and here is its information : ",
        updatedInventory : updatedInventory
    });
})


//@Desc Delete a specific inventory
//@Route DELETE /api/v1/inventories/:inventoryId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteInventory = asyncHandler(async(req,res)=>{
    const {inventoryId} =req.params;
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
    await prisma.inventory.delete({
        where : {
            id : inventoryId
        }
    });
    res.status(200).json({
        message : "The inventory has been removed successfully"
    });
})


//@Desc Delete all the inventories of a specific product
//@Route DELETE /api/v1/products/:productId/inventories
//@Access Private (needs both an access token and Admin permissions)
export const deleteProductInventories = asyncHandler(async(req,res) =>{
    const {productId} = req.params;
    if(!productId)
    {
        res.status(400);
        throw new Error("Please enter the productId");
    }
    const productFound = await prisma.product.findUnique({
        where : {
            id : productId
        }
    });
    if(!productFound)
    {
        res.status(404);
        throw new Error("This product is not found");
    }
    await prisma.inventory.deleteMany({
        where : {
            productId : productId
        }
    });
    res.status(200).json({
        message : "All the inventories of this product have been removed successfully"
    });
})



//@Desc Delete all the inventories in a specific warehouse
//@Route DELETE /api/v1/warehouses/:warehouseId/inventories
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteWarehouseInventories = asyncHandler(async(req,res)=>{
    const {warehouseId} = req.params;
    if(!warehouseId)
    {
        res.status(400);
        throw new Error("PLease enter the warehouse ID");
    }
    const warehouseFound = await prisma.warehouse.findUnique({
        where : {
            id : warehouseId
        }
    });
    if(!warehouseFound)
    {
        res.status(404);
        throw new Error("This warehouse is not found");
    }
    await prisma.inventory.deleteMany({
        where :{
            warehouseId : warehouseId
        }
    });
    res.status(200).json({
        message : "All the inventories in this warehouse have been removed successfully"
    })
})