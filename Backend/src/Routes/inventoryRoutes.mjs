import {Router} from "express"
import {createInventory,getAllInventories,getInventory,
    getProductInventories,getWarehouseInventories,updateInventory,
    deleteInventory,deleteProductInventories,deleteWarehouseInventories
} from "../Controllers/inventoryControllers.mjs"
const router = Router();

router.post("/products/:productId/warehouses/:warehouseId/inventories",createInventory);

router.get("/inventories",getAllInventories);

router.get("/inventories/:inventoryId",getInventory);

router.get("/products/:productId/inventories",getProductInventories);

router.get("/warehouses/:warehouseId/inventories",getWarehouseInventories);

router.patch("/inventories/:inventoryId",updateInventory);

router.delete("/inventories/:inventoryId",deleteInventory);

router.delete("/products/:productId/inventories",deleteProductInventories);

router.delete("/warehouses/:warehouseId/inventories",deleteWarehouseInventories);

export default router;