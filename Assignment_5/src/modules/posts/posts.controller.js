import { Router } from "express";
const router = Router()

import{creatnewpost} from "./posts.services.js"
import{deletebyid , getall} from "./posts.services.js"
router.post("/posts" , async(req , res)=>{
    const data = req.body
    const user = await creatnewpost(data)
    res.status(200).json({
        result : {
          user
        }
    })
})
router.delete("/delete/:id" , async(req, res)=>{
    const id = req.params.id
    const data = await deletebyid(id)
    res.status(200).json({
        result : {
          data
        }
    })
})

router.get("/getall" , async(req , res)=>{
   const body = req.body
   const data = await getall(body)
    res.status(200).json({
        result : {
          data
        }
    })
})
export default router
