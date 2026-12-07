import {Router} from "express";
import {addCategory,getAllCategories,updateCategory,deleteCategory,
    getCategory,deleteAllCategories} from "../Controllers/categoryControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.post("/",accessTokenValidate,addCategory);

router.get("/",accessTokenValidate,getAllCategories);

router.get("/:categoryId",accessTokenValidate,getCategory);

router.patch("/:categoryId",accessTokenValidate,updateCategory);

router.delete("/:categoryId",accessTokenValidate,deleteCategory);

router.delete("/",deleteAllCategories);

export default router;