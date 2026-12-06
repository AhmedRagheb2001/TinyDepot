import {Router} from "express"
import {createProduct,getAllProducts,getProducts,updateProduct,
    deleteProduct,deleteProducts,getProduct,deleteAllProducts,getSupplierProducts
} from "../Controllers/productControllers.mjs";
const router = Router();

router.post("/subCategories/:subcategoryId/suppliers/:supplierId/products",createProduct);

router.get("/products",getAllProducts);

router.get("/subCategories/:subcategoryId/products",getProducts);

router.get("/products/:productId",getProduct);

router.get("/suppliers/:supplierId/products",getSupplierProducts);

router.patch("/products/:productId",updateProduct);

router.delete("/products/:productId",deleteProduct);

router.delete("/subCategories/:subcategoryId/products",deleteProducts);

router.delete("/products",deleteAllProducts);

export default router;