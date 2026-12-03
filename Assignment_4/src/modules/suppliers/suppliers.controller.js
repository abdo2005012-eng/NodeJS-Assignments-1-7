import { Router } from "express";

import {
    createSupplierService,
    getSuppliersService,
    getSupplierByIdService,
    updateSupplierService,
    deleteSupplierService ,
    changeContactNumberService,
    addSupplierService,
    getSuppliersStartingWithFService
} from "./suppliers.services.js";

const router = Router();


router.post("/suppliers", async (req, res) => {

    const result = await createSupplierService(req.body);

    res.status(201).json({
        message: "Supplier created successfully",
        result
    });

});


router.get("/suppliers", async (req, res) => {

    const result = await getSuppliersService();

    res.status(200).json({
        message: "Suppliers retrieved successfully",
        suppliers: result
    });

});


router.get("/suppliers/:id", async (req, res) => {

    const result = await getSupplierByIdService(req.params.id);

    res.status(200).json({
        message: "Supplier retrieved successfully",
        supplier: result
    });

});


router.put("/suppliers/:id", async (req, res) => {

    const result = await updateSupplierService(
        req.params.id,
        req.body
    );

    res.status(200).json({
        message: "Supplier updated successfully",
        result
    });

});



router.delete("/suppliers/:id", async (req, res) => {

    const result = await deleteSupplierService(req.params.id);

    res.status(200).json({
        message: "Supplier deleted successfully",
        result
    });

});

router.patch("/suppliers/contact-number", async (req, res) => {
    const result = await changeContactNumberService();
    res.status(200).json({
        message: "Supplier deleted successfully",
        result
    });
})

router.post("/supplier/addSupplierService" ,async (req , res)=>{
const body = req.body
const result = await addSupplierService(body)
res.status(200).json({
    result
})
})
router.get("/getSuppliersStartingWithF" , async(req , res)=>{
    const result = await getSuppliersStartingWithFService() 
    res.status(200).json({
        result
    })
})
export default router;
