import {Router} from "express";
import {createOrder,getAllOrders,getOrder,getSupplierOrders,
    getUserOrders,deleteAllOrders,deleteOrder,deleteSupplierOrders,
    deleteUserOrders,approveOrder,rejectOrder,cancelOrder,markOrderOrdered,
    receiveOrder
} from "../Controllers/orderControllers.mjs";

const router = Router();

router.post("/suppliers/:supplierId/orders",createOrder);

router.get("/orders",getAllOrders);

router.get("/orders/:orderId",getOrder);

router.get("/suppliers/:supplierId/orders",getSupplierOrders);

router.get("/users/:userId/orders",getUserOrders);

router.delete("/orders",deleteAllOrders);

router.delete("/orders/:orderId",deleteOrder);

router.delete("/suppliers/:supplierId/orders",deleteSupplierOrders);

router.delete("/users/:userId/orders",deleteUserOrders);

router.patch("/orders/:orderId/approve",approveOrder);

router.patch("/orders/:orderId/reject",rejectOrder);

router.patch("/orders/:orderId/cancel",cancelOrder);

// router.patch("/orders/:orderId/mark-ordered",markOrderOrdered);

// router.patch("/orders/:orderId/receive",receiveOrder);

export default router;