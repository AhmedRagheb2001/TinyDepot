import {Router} from "express";
import {getAllUsers,deleteUser,getUser,updateUserAccount,updateMyAccount,deleteMyAccount} from "../Controllers/userControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.get("/",accessTokenValidate,getAllUsers);

router.get("/:userId",getUser);

router.patch("/me",accessTokenValidate,updateMyAccount);

router.patch("/:userId",accessTokenValidate,updateUserAccount);

router.delete("/me",accessTokenValidate,deleteMyAccount);

router.delete("/:userId",deleteUser);

export default router;