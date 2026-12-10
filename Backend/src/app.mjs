import express from "express";
import cors from "cors";
import helmet from "helmet";
import {errorHandler} from "./Middlewares/errorHandler.mjs";
import authRoutes from "./Routes/authRoutes.mjs";
import userRoutes from "./Routes/userRoutes.mjs";
import cookieParser from "cookie-parser";
import categoryRoutes from "./Routes/categoryRoutes.mjs";
import subcategoryRoutes from "./Routes/subCategoryRoutes.mjs";
import productRoutes from "./Routes/productRoutes.mjs";
import warehouseRoutes from "./Routes/warehouseRoutes.mjs";
import supplierRoutes from "./Routes/supplierRoutes.mjs";
import inventoryRoutes from "./Routes/inventoryRoutes.mjs";
import inventoryTransactionsRoutes from "./Routes/inventoryTransactionsRoutes.mjs";
import orderRoutes from "./Routes/orderRoutes.mjs";
import orderItemRoutes from "./Routes/orderItemRoutes.mjs";

const app = express();

//Register public middleware 
app.use(cors({
    origin : "*"
}));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({extended: true}))
app.use(cookieParser());

//Register Routes
app.use("/api/v1/auth",authRoutes);
app.use("/api/v1/users",userRoutes);
app.use("/api/v1/categories",categoryRoutes);
app.use("/api/v1",subcategoryRoutes);
app.use("/api/v1",productRoutes);
app.use("/api/v1/warehouses",warehouseRoutes);
app.use("/api/v1/suppliers",supplierRoutes);
app.use("/api/v1",inventoryRoutes);
app.use("/api/v1",inventoryTransactionsRoutes);
app.use("/api/v1",orderRoutes);
app.use("/api/v1",orderItemRoutes);
//Default GET route 
app.get("/",(req,res)=>{
    res.status(200).json({
        message : "Welcome to Tiny Depot"
    })
})

//Register the Error Handler Middleware
app.use(errorHandler);
export default app;