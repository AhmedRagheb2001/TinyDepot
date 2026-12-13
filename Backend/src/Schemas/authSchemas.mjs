import joi from "joi";

export const registerSchema = joi.object({
    firstName : joi.string().min(3).max(20).required(),
    lastName : joi.string().min(3).max(20).required(),
    email : joi.string().email().required(),
    password : joi.string().min(8).max(30).required()
});



export const loginSchema = joi.object({
    email : joi.string().email().required(),
    password : joi.string().min(8).max(30).required()
})

