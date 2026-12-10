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



//@Desc Delete all the orders of a specific user
//@Route DELETE /api/v1/users/:userId/orders
//@Access Private (needs both an access token and Admin permissions)
export const deleteUserOrders = asyncHandler(async(req,res) =>{
    const {userId} = req.params;
    if(!userId)
    {
        res.status(400);
        throw new Error("Please enter the user ID");
    }
    const userFound = await prisma.user.findUnique({
        where : {
            id : userId
        }
    });
    if(!userFound)
    {
        res.status(404);
        throw new Error("This user is not found");
    }
    await prisma.order.deleteMany({
        where : {
            createdBy : userId
        }
    });
    res.status(200).json({
        message : "All the orders of this user have been removed successfully"
    });
})



//@Desc Approve a specific order 
//@Route PATCH /api/v1/orders/:orderId/approve
//@Access Private (needs both an access token and Admin permissions)
export const approveOrder = asyncHandler(async(req,res) =>{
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
    const approvedOrder = await prisma.order.update({
        where : {
            id : orderId
        },
        data : {
            status : "APPROVED"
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
            supplier :{
                select : {
                    name : true,
                    email : true
                }
            }
        }
    });
    res.status(200).json({
        message : "The order has been approved successfully, and here is its information : ",
        approvedOrder : approvedOrder
    });
})



//@Desc Reject a specific order 
//@Route PATCH /api/v1/orders/:orderId/reject
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const rejectOrder = asyncHandler(async(req,res) =>{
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
    const rejectedOrder = await prisma.order.update({
        where : {
            id : orderId
        },
        data : {
            status : "REJECTED"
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
    res.status(200).json({
        message : "The order has been rejected, and here is its information : ",
        rejectedOrder : rejectedOrder
    });
})




//@Desc Cancel a specific order
//@Route PATCH /api/v1/orders/:orderId/cancel
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const cancelOrder = asyncHandler(async(req,res) =>{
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
    const cancelledOrder = await prisma.order.update({
        where : {
            id : orderId
        },
        data : {
            status : "CANCELLED"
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
    res.status(200).json({
        message : "The order has been cancelled successfully, and here is its information : ",
        cancelledOrder : cancelledOrder
    });
})



//@Desc Mark a specific order as Ordered
//@Route PATCH /api/v1/orders/:orderId/mark-ordered
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const markOrderOrdered = asyncHandler(async(req,res) =>{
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
    const orderedOrder = await prisma.order.update({
        where : {
            id  : orderId
        },
        data : {
            status : "ORDERED"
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
    res.status(200).json({
        message : "The order has been ordered successfully, and here is its information : ",
        orderedOrder : orderedOrder
    });
})




//@Desc Mark a specific order as received
//@Route PATCH /api/v1/orders/:orderId/receive
//@Access Private (needs an access token and Admin or Warehouse manager permissions)
export const receiveOrder = asyncHandler(async(req,res) =>{
    const {orderId} = req.params;
    if(!orderId)
    {
        res.status(400);
        throw new Error("Please enter the Order ID");
    }
    const orderFound = await prisma.order.findUnique({
        where : {
            id : orderId
        }
    });
    if(!orderFound)
    {
        res.status(404);
        throw new Error("The order is not found");
    }
    const receivedOrder = await prisma.order.update({
        where : {
            id : orderId
        },
        data : {
            status: "RECEIVED"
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
    res.status(200).json({
        message : "The order has been received successfully, and here is its information : ",
        receivedOrder : receivedOrder
    });
})
