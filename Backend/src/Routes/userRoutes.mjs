import {Router} from "express";
import {getAllUsers,deleteUser,getUser,updateUserAccount,updateMyAccount,deleteMyAccount} from "../Controllers/userControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.get("/users",accessTokenValidate,getAllUsers);

router.get("/users/:userId",getUser);

router.patch("/users/me",accessTokenValidate,updateMyAccount);

router.patch("/users/:userId",accessTokenValidate,updateUserAccount);

router.delete("/users/me",accessTokenValidate,deleteMyAccount);

router.delete("/users/:userId",deleteUser);

export default router;