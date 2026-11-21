import {Router} from "express";
import{getAllSubcategories,createSubCategory,getSubCategories
    ,updatingSubcategory,deleteSubcategory,deleteSubcategories} from "../Controllers/subCategoryControllers.mjs";
    
const router = Router();

router.get("/subCategories",getAllSubcategories);

router.get("/categories/:categoryId/subCategories",getSubCategories);

router.post("/categories/:categoryId/subCategories",createSubCategory);

router.patch("/subCategories/:subcategoryId",updatingSubcategory);

router.delete("/subCategories/:subcategoryId",deleteSubcategory);   

router.delete("/categories/:categoryId/subCategories",deleteSubcategories)

export default router;