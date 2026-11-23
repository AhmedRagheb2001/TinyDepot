import {Router} from "express"
import {createProduct,getAllProducts,getProducts,updateProduct,
    deleteProduct,deleteProducts
} from "../Controllers/productControllers.mjs";
const router = Router();

router.post("/subCategories/:subcategoryId/products",createProduct);

router.get("/products",getAllProducts);

router.get("/subCategories/:subcategoryId/products",getProducts);

router.patch("/products/:productId",updateProduct);

router.delete("/products/:productId",deleteProduct);

router.delete("/subCategories/:subcategoryId/products",deleteProducts);

export default router;