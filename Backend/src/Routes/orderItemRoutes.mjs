import {Router} from "express";
import {createOrderItem,getOrderItems,
    getAllOrderItems,getOrderItem,updateOrderItem,deleteOrderItem,
    deleteAllOrderItems,deleteOrderItems
} from "../Controllers/orderItemControllers.mjs";

const router = Router();


router.post("/orders/:orderId/products/:productId/orderItems",createOrderItem);

router.get("/orders/:orderId/orderItems",getOrderItems);

router.get("/orderItems",getAllOrderItems);

router.get("/orderItems/:orderItemId",getOrderItem);

router.patch("/orderItems/:orderItemId",updateOrderItem);

router.delete("/orderItems/:orderItemId",deleteOrderItem);

router.delete("/orderItems",deleteAllOrderItems);

router.delete("/orders/:orderId/orderItems",deleteOrderItems);

export default router;