import {Router} from "express";
import {registerUser,loginUser,refreshToken} from "../Controllers/authControllers.mjs"
import refreshTokenValidate from "../Middlewares/refreshTokenValidate.mjs";

const router = Router();

router.post("/register",registerUser);

router.post("/login",loginUser);

// router.post("/logout");

router.post("/refresh",refreshTokenValidate,refreshToken)

export default router;