import {Router} from "express";
import {registerUser,loginUser,refreshToken,logout,getMyAccount} from "../Controllers/authControllers.mjs"
import refreshTokenValidate from "../Middlewares/refreshTokenValidate.mjs";
import accessTokenValidate from "../Middlewares/accessTokenValidate.mjs";
import authorizeRoles from "../Middlewares/authorize.mjs";

const router = Router();

router.post("/register",accessTokenValidate,authorizeRoles("ADMIN"),registerUser);

router.post("/login",loginUser);

router.post("/logout",accessTokenValidate,logout);

router.post("/refresh",refreshTokenValidate,refreshToken)

router.get("/me",accessTokenValidate,getMyAccount);

export default router;