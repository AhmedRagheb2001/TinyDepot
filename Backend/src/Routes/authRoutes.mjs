import {Router} from "express";
import {registerUser,loginUser,refreshToken,logout} from "../Controllers/authControllers.mjs"
import refreshTokenValidate from "../Middlewares/refreshTokenValidate.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";

const router = Router();

router.post("/register",registerUser);

router.post("/login",loginUser);

router.post("/logout",accessTokenValidate,logout);

router.post("/refresh",refreshTokenValidate,refreshToken)

export default router;