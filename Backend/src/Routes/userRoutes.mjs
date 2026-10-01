import {Router} from "express";
import {getAllUsers,deleteUser,getUser} from "../Controllers/userControllers.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.get("/users",accessTokenValidate,getAllUsers);

router.delete("/users/:userId",deleteUser)

router.get("/users/:userId",getUser);


export default router;