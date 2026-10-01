import {Router} from "express";
import {registerUser,loginUser} from "../Controllers/authControllers.mjs"
const router = Router();

router.post("/register",registerUser);

router.post("/login",loginUser);

// router.post("/logout");

// router.post("/refresh",refreshToken)

export default router;