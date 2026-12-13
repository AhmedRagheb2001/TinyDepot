import asyncHandler from "express-async-handler";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import accessTokenGenerate from "../Utils/generateAccessToken.mjs";

import{registerUserService,loginUserService,refreshTokenService

} from "../Services/authServices.mjs";

//@desc Register a new user
//@route POST /api/v1/auth/register
//@access Public
export const registerUser = asyncHandler(async (req,res) => {
    const newUser = await registerUserService(req.body);
    return res.status(201).json({
        message :"The account has been created successfully",
        newUser : newUser
    })
})
//@Desc Login into existing account
//@Route POST /api/v1/auth/login
//@access Public
export const loginUser = asyncHandler(async(req,res) =>{
    const userFound = await loginUserService(req.body);
    const accessToken = accessTokenGenerate(userFound);
    const refreshToken = jwt.sign({
        id : userFound.id
    },
    process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn : "7d"
    });
    res.cookie("refreshToken", refreshToken, {maxAge : 1000*60*60*24*7,
        httpOnly : true,
        path: "/api/v1/auth/refresh"
    });
    res.cookie("accessToken",accessToken,{maxAge : 1000*60*15,
        httpOnly: true
    });
    res.status(200).json({
        message : `Login successfully`
    });
})

//@Desc Refresh the access token
//@Route POST /api/v1/auth/refresh
//@Access Public
export const refreshToken = asyncHandler (async (req,res) =>{
    const newAccessToken = await refreshTokenService(req.userId);
    res.clearCookie ("accessToken");
    res.cookie("accessToken",newAccessToken,{
        httpOnly : true,
        maxAge : 1000*60*15
    })
    res.status(200).json({
        message: "Here is the new access token"
    });
})

//@Desc Logout from the account
//@Route POST /api/v1/auth/logout
//@Access Private(needs an access token)
export const logout = (req,res) =>{
    res.clearCookie("accessToken");
    res.clearCookie("refreshToken",
        {
            path : "/api/v1/auth/refresh"
        }
    );
    res.status(200).json({
        message : "Logout successfully"
    });
}

//@Desc Get the current authenticated user account
//@Route GET /api/v1/auth/me
//@Access Private (needs an access token)
export const getMyAccount = asyncHandler(async(req,res) =>{
    const {id, firstName, lastName, email, role} = req.user;
    res.status(200).json({
        message : "Here is the user information",
        id, 
        firstName,
        lastName,
        email,
        role
    })
})