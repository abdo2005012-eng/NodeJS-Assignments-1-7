import { Router } from "express";
import {createProductService} from "./product.services.js"
import {getProductsService} from "./product.services.js"
import {getProductsServicebyid} from "./product.services.js"
import {updateProductService} from "./product.services.js"
import {daleteProductService} from "./product.services.js"
import {addCategoryService} from "./product.services.js"
import { removeCategoryService } from "./product.services.js";
import { makeProductNameNotNullService } from "./product.services.js";
import {getHighestStockProductService} from "./product.services.js"
import { getAllSalesService } from "./product.services.js";
import { updateBreadPriceService } from "./product.services.js";
import { deleteEggsService } from "./product.services.js";
const router = Router();

router.post("/products", async (req, res) => { // 
    const { ProductName, Price, StockQuantity, SupplierID } = req.body
    const result =await createProductService(req.body)
      
  res.status(201).json({
    result
  })
})


router.get("/products", async (req, res) => { // 
  
      const result = await getProductsService()
  res.status(200).json({
    result
  })
})


router.get("/products/:id", async (req, res) => { // 
    const {id} = req.params
      const result = await getProductsServicebyid(id)
  res.status(200).json({
    result
  })
})


router.put("/products/:id", async (req, res) => { // 
    const {id} = req.params
    const data = req.body
      const result = await updateProductService(id , data)
  res.status(200).json({
    result
  })
})

router.delete("/products/:id", async (req, res) => { // 
    const {id} = req.params
 
      const result = await daleteProductService(id )
  res.status(200).json({
    result
  })
})


router.patch("/products/category" , async(req , res)=>{
 const result = await addCategoryService ( )
  res.status(200).json({
    result
})
  })

  router.patch("/products/category/remove", async (req, res) => {

    const result = await removeCategoryService();

    res.status(200).json({
        result
    });

});

router.patch("/products/product-name-not-null", async (req, res) => {

    const result = await makeProductNameNotNullService();

    res.status(200).json({
        result
    });

});

router.put("/updateBreadPrice", async (req, res) => {

    const result = await updateBreadPriceService();

    res.status(200).json({
        result
    });

});

router.delete("/deleteEggs", async (req, res) => {

    const result = await deleteEggsService();

    res.status(200).json({
        result
    });

});

router.get("/getHighest" , async(req , res)=>{
    const result =await getHighestStockProductService()
    res.status(200).json({
        result
    })
})

router.get("/getAllSalesService" , async(req , res)=>{
    const result =await getAllSalesService()
    res.status(200).json({
        result
    })
})


getAllSalesService
export default router;
