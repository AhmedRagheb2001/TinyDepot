import {Router} from "express";
import {addCategory,getAllCategories} from "../Controllers/categoryControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.post("/",accessTokenValidate,addCategory);

router.get("/",accessTokenValidate,getAllCategories);


export default router;