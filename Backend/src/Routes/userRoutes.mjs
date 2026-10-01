import {Router} from "express";
import {getAllUsers,deleteUser,getUser} from "../Controllers/userControllers.mjs";
import refreshTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.get("/users",refreshTokenValidate,getAllUsers);

router.delete("/users/:userId",deleteUser)

router.get("/users/:userId",getUser);


export default router;