import {Router} from "express";
import {getAllUsers,deleteUser} from "../Controllers/userControllers.mjs";

const router = Router();

router.get("/users",getAllUsers);

router.delete("/users/:userId",deleteUser)

export default router;