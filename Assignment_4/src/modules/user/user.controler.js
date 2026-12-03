import { Router } from "express";
import { createStoreManagerService } from "./user.services.js";
import { revokeUpdateService } from "./user.services.js";
import { grantDeleteSalesService } from "./user.services.js";
const router = Router();

router.post("/createStoreManager", async (req, res) => {

    const result = await createStoreManagerService();

    res.status(201).json({
        result
    });

});


router.put("/revokeUpdate", async (req, res) => {

    const result = await revokeUpdateService();

    res.status(200).json({
        result
    });

});

router.put("/grantDeleteSales", async (req, res) => {

    const result = await grantDeleteSalesService();

    res.status(200).json({
        result
    });

});



export default router;
