import asyncHandler from "express-async-handler";
import{getAllSuppliersService,getSupplierService,createSupplierService,
    updateSupplierService,deleteAllSuppliersService,deleteSupplierService
} from "../Services/supplierServices.mjs";

//@Desc Get all Suppliers
//@Route GET /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const getAllSuppliers = asyncHandler(async(req,res) =>{
    const allSuppliers = await getAllSuppliersService();
    res.status(200).json({
        message : "Here are all the suppliers : ",
        allSuppliers : allSuppliers
    });
})

//@Desc Get a specific supplier
//@Route GET /api/v1/suppliers/:supplierId
//@Access Private(needs an access token only)
export const getSupplier = asyncHandler(async(req,res) =>{
    const supplierFound = await getSupplierService(req.params);
    res.status(200).json({
        message :"Here is the information of the supplier : ",
        supplierFound : supplierFound
    });
})

//@Desc Add a new supplier
//@Route POST /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const createSupplier = asyncHandler(async(req,res) =>{
    const newSupplier = await createSupplierService(req.body);
    res.status(200).json({
        message : "The new supplier has been added successfully, and here is his information : ",
        newSupplier : newSupplier
    });
})

//@Desc Update a specific supplier 
//@Route PATCH /api/v1/suppliers/:supplierId
//@Access Private (needs both an access token and Admin permissions)
export const updateSupplier = asyncHandler(async(req,res) =>{
    const updatedSupplier = await updateSupplierService(req.params,req.body);
    res.status(200).json({
        message : "The supplier has been modified successfully , and here is his new information : ",
        updatedSupplier : updatedSupplier
    });
})

//@Desc Delete all of the suppliers
//@Route DELETE /api/v1/suppliers
//@Access Private (needs both an access token and Admin permissions)
export const deleteAllSuppliers = asyncHandler(async(req,res) =>{
    await deleteAllSuppliersService();
    res.status(200).json({
        message : "All the suppliers have been removed successfully"
    });
})

//@Desc Delete a specific supplier
//@Route DELETE /api/v1/suppliers/:supplierId
//@Access Private (needs both an access token and Admin permissions)
export const deleteSupplier = asyncHandler(async(req,res) =>{
    await deleteSupplierService(req.params);
    res.status(200).json({
        message : "The supplier has been removed successfully"
    })
})

