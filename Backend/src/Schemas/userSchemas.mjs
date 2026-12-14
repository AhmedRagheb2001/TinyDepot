import joi from "joi";

export const updateUserSchema = joi.object({
    firstName : joi.string().min(3).max(20),
    lastName : joi.string().min(3).max(20),
    email : joi.string().email(),
    role : joi.string().valid(
        "ADMIN",
        "STAFF",
        "WAREHOUSE_MANAGER"
    )
}).min(1);


export const updateMyAccountSchema = joi.object({
    firstName : joi.string().min(3).max(20),
    lastName : joi.string().min(3).max(20),
    email : joi.string().email(),
    password : joi.string().min(8).max(30)
}).min(1);



