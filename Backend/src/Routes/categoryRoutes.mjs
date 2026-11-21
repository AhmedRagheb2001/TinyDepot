import {Router} from "express";
import {addCategory,getAllCategories,updateCategory,deleteCategory,getCategory} from "../Controllers/categoryControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.post("/",accessTokenValidate,addCategory);

router.get("/",accessTokenValidate,getAllCategories);

router.patch("/:categoryId",accessTokenValidate,updateCategory);

router.delete("/:categoryId",accessTokenValidate,deleteCategory);

router.get("/:categoryId",accessTokenValidate,getCategory);

export default router;