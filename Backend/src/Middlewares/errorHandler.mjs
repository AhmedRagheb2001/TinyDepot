import STATUSCODES from "../Constants/StatusCode.mjs";

export const errorHandler = (err,req,res,next) =>{
    console.error("FULL ERROR:", err);
    const statusCode = res.statusCode === 200 ? STATUSCODES.SERVER_ERROR : res.statusCode;
    switch (statusCode)
    {
        case STATUSCODES.BAD_REQUEST : 
            res.status(statusCode).json({
                title : "Bad Request",
                errorMessage : err.message ,
                stackTrace : err.stack
            })
            break;
        
        case STATUSCODES.UNAUTHENTICATED : 
            res.status(statusCode).json({
                title : "Unauthenticated",
                errorMessage : err.message,
                stackTrace : err.stack
            })
            break;
        case STATUSCODES.UNAUTHORIZED :
            res.status(statusCode).json({
                title : "Unauthorized",
                errorMessage : err.message ,
                stackTrace : err.stack
            })
            break;
        case STATUSCODES.NOTFOUND :
            res.status(statusCode).json({
                title : "Not Found",
                errorMessage : err.message,
                stackTrace : err.stack
            })
            break;
        case STATUSCODES.CONFLICT : 
            res.status(statusCode).json({
                title : "Conflict",
                errorMessage : err.message,
                stackTrace : err.stack
            })
            break;
        case STATUSCODES.TOO_MANY_REQUESTS :
            res.status(statusCode).json({
                title : "Too Many Requests",
                errorMessage : err.message,
                stackTrace  : err.stack
            })
            break;
        default : 
            res.status(statusCode).json({
                title : "Server Error",
                errorMessage : err.message,
                stackTrace : err.stack
            })
    }
}