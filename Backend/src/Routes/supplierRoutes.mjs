import {Router} from "express";
import {getAllSuppliers,getSupplier,createSupplier,
    updateSupplier,deleteAllSuppliers,deleteSupplier
} from "../Controllers/supplierControllers.mjs";
const router = Router();

router.get("/",getAllSuppliers);

router.get("/:supplierId",getSupplier);

router.post("/",createSupplier);

router.patch("/:supplierId",updateSupplier);

router.delete("/",deleteAllSuppliers);

router.delete("/:supplierId",deleteSupplier);

export default router;