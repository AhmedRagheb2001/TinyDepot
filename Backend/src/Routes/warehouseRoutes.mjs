import {Router} from "express";
import {createWarehouse,getAllWarehouses,getWarehouse,
    updateWarehouse,deleteWarehouse,deleteAllWarehouses
} from "../Controllers/warehouseControllers.mjs";
const router = Router();

router.post("/",createWarehouse);

router.get("/",getAllWarehouses);

router.get("/:warehouseId",getWarehouse);

router.patch("/:warehouseId",updateWarehouse);

router.delete("/:warehouseId",deleteWarehouse);

router.delete("/",deleteAllWarehouses);

export default router;