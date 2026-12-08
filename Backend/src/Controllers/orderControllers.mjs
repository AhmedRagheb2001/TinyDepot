import prisma from "../Config/prisma.mjs";
import asyncHandler from "express-async-handler";

/* Here is a note to change the userId from the body of the request to be extracted from the re.user */
//@Desc Create a new Order
//@Route POST /api/v1/suppliers/:supplierId/orders
//@Access Private (needs both an access token and Admin or Warehouse permissions)
export const createOrder = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
    const {userId , expectedDeliveryDate} = req.body;
    if(!supplierId)
    {
        res.status(400);
        throw new Error("Please enter the supplier ID")
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        res.status(404);
        throw new Error("This supplier is not found");
    }
    const newOrder = await prisma.order.create({
        data : {
            createdBy : userId,
            expectedDeliveryDate : new Date(expectedDeliveryDate.split("-").reverse().join("-")),
            supplierId : supplierId
        },
        select : {
            id : true,
            status: true,
            expectedDeliveryDate : true,
            createdAt : true,
            updatedAt : true,
            creator : {
                select : {
                    firstName : true,
                    lastName : true,
                    email : true,
                    role : true
                }
            },
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    res.status(201).json({
        message : "A new order has been created successfully, and here is its information : ",
        newOrder : newOrder
    });
})


//@Desc Get all of the orders 
//@Route GET /api/v1/orders
//@Access Private (needs both an access token and Admin or Warehouse Permissions)
export const getAllOrders = asyncHandler(async(req,res) =>{
    const allOrders = await prisma.order.findMany({
        select : {
            id : true ,
            status : true,
            creator : {
                select :{
                    firstName : true,
                    lastName : true,
                    email : true,
                    role : true
                }
            },
            expectedDeliveryDate : true,
            createdAt : true,
            updatedAt : true,
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all of the orders : ",
        allOrders : allOrders
    });
})


//@Desc Get a specific order 
//@Route GET /api/v1/orders/:orderId
//@Access Private (needs both an access token and Admin or Warehouse permissions)
export const getOrder = asyncHandler(async(req,res) =>{
    const {orderId} = req.params;
    if(!orderId)
    {
        res.status(400);
        throw new Error("Please enter the order ID");
    }
    const orderFound = await prisma.order.findUnique({
        where : {
            id : orderId
        },
        select : {
            id : true,
            status : true,
            creator : {
                select : {
                    firstName : true,
                    lastName : true,
                    email : true,
                    role : true
                }
            },
            expectedDeliveryDate : true,
            createdAt : true,
            updatedAt : true,
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    if(!orderFound)
    {
        res.status(404);
        throw new Error("This order is not found");
    }
    res.status(200).json({
        message : "Here is the order, and its information : ",
        orderFound : orderFound
    });
})


//@Desc Get all of the orders issued by a specific supplier
//@Route GET /api/v1/suppliers/:supplierId/orders
//@Access Private (needs both an access token and Admin permissions)
export const getSupplierOrders = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
    if(!supplierId)
    {
        res.status(400);
        throw new Error("Please enter the supplier ID");
    }
    const supplierFound = await prisma.supplier.findUnique({
        where : {
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        res.status(404);
        throw new Error("This supplier is not found");
    }
    const orders = await prisma.order.findMany({
        where : {
            supplierId : supplierId
        },
        select : {
            id: true,
            status : true,
            creator :{
                select :{
                    firstName : true,
                    lastName : true,
                    email : true,
                    role : true
                }
            },
            expectedDeliveryDate : true,
            createdAt : true,
            updatedAt : true,
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all the orders issued by this supplier : ",
        orders : orders
    })
})



//@Desc Get all of the orders created by a specific user
//@Route GET /api/v1/users/:userId/orders
//@Access Private (needs both an access token and Admin permissions)
export const getUserOrders = asyncHandler(async(req,res) =>{
    const {userId} = req.params;
    if(!userId)
    {
        res.status(400);
        throw new Error("Please enter the User ID");
    }
    const userFound = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });
    const orders = await prisma.order.findMany({
        where :{
            createdBy : userId
        },
        select : {
            id :true,
            status: true,
            creator : {
                select : {
                    firstName : true,
                    lastName : true,
                    email : true,
                    role : true
                }
            },
            expectedDeliveryDate : true,
            createdAt : true,
            updatedAt  : true,
            supplier : {
                select : {
                    name : true,
                    email : true
                }
            }
        }
    })
    res.status(200).json({
        message : "Here are all of the orders created by this user : ",
        orders : orders
    });
})


//@Desc Delete all of the orders
//@Route DELETE /api/v1/orders
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllOrders = asyncHandler(async(req,res) =>{
    await prisma.order.deleteMany();
    res.status(200).json({
        message : "All of the orders have been removed successfully"
    });
})


//@Desc Delete a specific order
//@Route /api/v1/orders/:orderId
//@Access Private (needs both an access token and Admin or Warehouse permissions)
export const deleteOrder = asyncHandler(async(req,res) =>{
    const {orderId} = req.params;
    if(!orderId)
    {
        res.status(400);
        throw new Error("Please enter the order ID");
    }
    const orderFound = await prisma.order.findUnique({
        where : {
            id : orderId
        }
    });
    if(!orderFound)
    {
        res.status(404);
        throw new Error("This order is not found");
    }
    await prisma.order.delete({
        where : {
            id : orderId
        } 
    });
    res.status(200).json({
        message : "The order has been removed successfully"
    });
})



//@Desc Delete all of the orders issued by a specific supplier 
//@Route DELETE /api/v1/suppliers/:supplierId/orders
//@Access Private (needs both an access token and Admin permissions)
export const deleteSupplierOrders = asyncHandler(async(req,res) =>{
    const {supplierId} = req.params;
    if(!supplierId){
        res.status(400);
        throw new Error("Please enter the supplier ID");
    }
    const supplierFound = await prisma.supplier.findUnique({
        where :{
            id : supplierId
        }
    });
    if(!supplierFound)
    {
        res.status(404);
        throw new Error("This supplier is not found");
    }
    await prisma.order.deleteMany({
        where : {
            supplierId : supplierId
        }
    });
    res.status(200).json({
        message : "All the orders that were issued by this supplier have been removed successfully"
    });
})