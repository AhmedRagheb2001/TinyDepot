import {Router} from "express";
import{getAllSubcategories,createSubCategory,getSubCategories
    ,updateSubcategory,deleteSubcategory,deleteSubcategories,
deleteAllSubcategories} from "../Controllers/subCategoryControllers.mjs";
    
const router = Router();

router.get("/subCategories",getAllSubcategories);

router.get("/categories/:categoryId/subCategories",getSubCategories);

router.post("/categories/:categoryId/subCategories",createSubCategory);

router.patch("/subCategories/:subcategoryId",updateSubcategory);

router.delete("/subCategories/:subcategoryId",deleteSubcategory);   

router.delete("/categories/:categoryId/subCategories",deleteSubcategories)

router.delete("/subCategories",deleteAllSubcategories)

export default router;