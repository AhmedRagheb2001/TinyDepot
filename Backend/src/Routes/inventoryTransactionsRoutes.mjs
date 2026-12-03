import {Router} from "express";
import {createInventoryTransaction, getInventoryTransactions} from "../Controllers/inventoryTransactionsControllers.mjs";
const router = Router();

router.post("/inventories/:inventoryId/inventoryTransactions",createInventoryTransaction);

router.get("/inventories/:inventoryId/inventoryTransactions",getInventoryTransactions);

// router.get("/inventoryTransactions",getAllInventoryTransactions);

// router.get("/inventoryTransactions/:inventoryTransactionId",getInventoryTransaction);

// router.patch("/inventoryTransactions/:inventoryTransactionId",updateInventoryTransaction);

// router.delete("/inventoryTransactions",deleteAllInventoryTransactions);

// router.delete("/inventoryTransactions/:inventoryTransactionsId",deleteInventoryTransaction);

// router.delete("/inventories/:inventoryId/inventoryTransactions",deleteInventoryTransactions);


export default router;
