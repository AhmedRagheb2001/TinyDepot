import {Router} from "express";
import {createInventoryTransaction, getInventoryTransactions,
    getAllInventoryTransactions,getInventoryTransaction,updateInventoryTransaction,
    deleteAllInventoryTransactions,deleteInventoryTransaction,deleteInventoryTransactions
} from "../Controllers/inventoryTransactionsControllers.mjs";
const router = Router();

router.post("/inventories/:inventoryId/inventoryTransactions",createInventoryTransaction);

router.get("/inventories/:inventoryId/inventoryTransactions",getInventoryTransactions);

router.get("/inventoryTransactions",getAllInventoryTransactions);

router.get("/inventoryTransactions/:inventoryTransactionId",getInventoryTransaction);

router.patch("/inventoryTransactions/:inventoryTransactionId",updateInventoryTransaction);

router.delete("/inventoryTransactions",deleteAllInventoryTransactions);

router.delete("/inventoryTransactions/:inventoryTransactionId",deleteInventoryTransaction);

router.delete("/inventories/:inventoryId/inventoryTransactions",deleteInventoryTransactions);


export default router;
