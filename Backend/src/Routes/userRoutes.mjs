import {Router} from "express";
import {getAllUsers,deleteUser,getUser} from "../Controllers/userControllers.mjs";

const router = Router();

router.get("/users",getAllUsers);

router.delete("/users/:userId",deleteUser)

router.get("/users/:userId",getUser);


export default router;