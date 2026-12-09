import asyncHandler from "express-async-handler";
import prisma from "../Config/prisma.mjs";

//@Desc Create a new OrderItem
//@Route /api/v1/orders/:orderId/products/:productId/orderItems
//@Access Private (needs both an access token and Admin or Warehouse permissions)
export const createOrderItem = asyncHandler(async(req,res) =>{
    const {orderId,productId} = req.params;
    let quantity = req.body.quantity;
    if(!orderId) {
        res.status(400);
        throw new Error("Please enter the order ID");
    }
    if(!productId)
    {
        res.status(400);
        throw new Error("Please enter the product ID");
    }
    if(!quantity)
    {
        res.status(400);
        throw new Error("Please enter the quantity of the order item");
    }
    quantity = Number(quantity);
    if(quantity <=0)
    {
        res.status(400);
        throw new Error("The quantity should be greater than 0");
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

    const newOrderItem = await prisma.orderItem.create({
        data : {
            quantity : quantity,
            unitPrice : productFound.price,
            orderId : orderId,
            productId : productId
        },
        select : {
            id : true,
            quantity : true,
            unitPrice : true,
            createdAt : true,
            updatedAt : true,
            product : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(201).json({
        message : "The order item has been created successfully, and here is its information : ",
        newOrderItem : newOrderItem
    });

})


//@Desc Get all the orderitems of a specific order
//@Route GET /api/v1/orders/:orderId/orderItems
//@Access Private(needs both an access token and Admin or Warehouse permissions)
export const getOrderItems = asyncHandler(async(req,res) =>{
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
        throw new Error("This order is not found");
    }
    const orderItems = await prisma.orderItem.findMany({
        where : {
            orderId : orderId
        },
        select : {
            id : true,
            quantity : true,
            unitPrice : true,
            createdAt : true,
            updatedAt : true,
            product : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all the order items of this order : ",
        orderItems : orderItems
    });
})



//@Desc  Get all of the order items
//@Route GET /api/v1/orderItems
//@Access Private (needs both an access token and Admin permissions)
export const getAllOrderItems = asyncHandler(async(req,res) =>{
    const allOrderItems = await prisma.orderItem.findMany({
        select : {
            id : true,
            quantity : true,
            unitPrice : true,
            createdAt : true,
            updatedAt : true,
            orderId : true,
            product : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here are all of the order items : ",
        allOrderItems : allOrderItems
    });
})


//@Desc Get a specific order item
//@Route GET /api/v1/orderItems/:orderItemId
//@Access Private (needs both an access token and Admin permission)
export const getOrderItem = asyncHandler(async(req,res) =>{
    const {orderItemId} = req.params;
    if(!orderItemId)
    {
        res.status(400);
        throw new Error("Please enter the order item ID");
    }
    const orderItemFound = await prisma.orderItem.findUnique({
        where : {
            id : orderItemId
        },
        select : {
            id : true,
            quantity : true,
            unitPrice : true,
            createdAt : true,
            updatedAt : true,
            orderId : true,
            product : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "Here is the order item, and its information : ",
        orderItemFound : orderItemFound
    })
})


//@Desc Update a specific product 
//@Route PATCH /api/v1/orderItems/:orderItemId
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const updateOrderItem = asyncHandler(async(req,res) =>{
    const {orderItemId} = req.params;
    let quantity = req.body.quantity;
    if(!orderItemId)
    {
        res.status(400);
        throw new Error("Please enter the order Item ID");
    }
    const orderItemFound  = await prisma.orderItem.findUnique({
        where : {
            id : orderItemId
        }
    });
    if(!orderItemFound)
    {
        res.status(404);
        throw new Error("This order item is not found");
    }
    if(!quantity)
    {
        res.status(400);
        throw new Error("Please enter the quantity");
        
    }
    quantity = Number(quantity);
    if(quantity <=0)
    {
        res.status(400);
        throw new Error("The quantity should be greater than 0");
    }
    const updatedOrderItem = await prisma.orderItem.update({
        where : {
            id : orderItemId
        },
        data : {
            quantity : quantity
        },
        select : {
            id : true,
            quantity : true,
            unitPrice :true,
            createdAt : true,
            updatedAt : true,
            orderId : true,
            product : {
                select : {
                    name : true
                }
            }
        }
    });
    res.status(200).json({
        message : "This orderItem has been modified successfully, and here is its new information : ",
        updatedOrderItem : updatedOrderItem
    });

})



//@Desc Delete a specific order item
//@Route DELETE /api/v1/orderItems/:orderItemId
//@Access Private(needs both an access token and Admin or Warehouse manager permissions)
export const deleteOrderItem = asyncHandler(async(req,res) =>{
    const {orderItemId} = req.params;
    if(!orderItemId)
    {
        res.status(400);
        throw new Error("Please enter the order item ID");
    }
    const orderItemFound = await prisma.orderItem.findUnique({
        where : {
            id : orderItemId
        }
    });
    if(!orderItemFound)
    {
        res.status(404);
        throw new Error("This order item is not found");
    }
    await prisma.orderItem.delete({
        where : {
            id : orderItemId
        }
    });
    res.status(200).json({
        message : "This order item has been removed successfully"
    });
})


//@Desc Delete all of the order items
//@Route DELETE /api/v1/orderItems
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllOrderItems = asyncHandler(async(req,res) =>{
    await prisma.orderItem.deleteMany();
    res.status(200).json({
        message : "All of the order items have been removed successfully"
    });
})



//@Desc Delete all the order items of a specific order
//@Route DELETE /api/v1/orders/:orderId/orderItems
//@Access Private (needs both an access token and Admin or Warehouse manager permissions)
export const deleteOrderItems = asyncHandler(async (req,res) =>{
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
        throw new Error("This order is not found");
    }
    await prisma.orderItem.deleteMany({
        where : {
            orderId : orderId
        }
    });
    res.status(200).json({
        message : "All the order items of this order have been removed successfully"
    });
})