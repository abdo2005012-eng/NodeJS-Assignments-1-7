import { Router } from "express";
const router = Router()
import { createSaleService } from "./sales.services.js";
import { GetAllSales } from "./sales.services.js";
import {getSalesByProductService} from "./sales.services.js" ;
import { getTotalQuantitySoldService } from "./sales.services.js";
import { getNeverSoldProductsService } from "./sales.services.js";
router.post("/sales" , async(req , res)=>{
const result = await createSaleService(req.body) 
res.status(200).json({
    result
})
})

router.get("/sales" , async(req , res)=>{
const result = await GetAllSales()
res.status(200).json({
    result
})
})

router.get("/sales/product/:id" , async(req , res)=>{
    const result = await getSalesByProductService(req.params.id)
    res.status(201).json({
        result
    })
})


router.get("/getTotal" , async(req , res)=>{
    const result = await getTotalQuantitySoldService()
    res.status(201).json({
        result
    })
})


router.get("/getNeverSoldProducts" , async(req , res)=>{
    const result = await getNeverSoldProductsService()
    res.status(201).json({
        result
    })
})




export default router
