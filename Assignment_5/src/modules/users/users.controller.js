import { Router } from "express";
const router = Router()
import { creatuser } from "./users.services.js";
import { createOrUpdateUser } from "./users.services.js"
import { getUserByEmail } from "./users.services.js"
import { getUserById } from "./users.services.js"
router.post("/creatuser/:id", async (req, res) => {
    const id = req.params.id
    const data = req.body
    // const data = {
    //     ...req.body ,
    //     id:id
    // }
    const user = await creatuser(data)
    res.status(200).json({
        result: {
            user
        }
    })
})

router.put("/updateddata/:id", async (req, res) => {
    const id = req.params.id
    const data = req.body
    const user = await createOrUpdateUser(id, data)
    res.status(200).json({
        result: {
            user
        }
    })
})

router.get("/users/by-email", async (req, res) => {
    const email = req.query.email
    const user = await getUserByEmail(email)
    res.status(200).json({
        result: {
            user
        }
    })
})
router.get("/getUserById/:id", async (req, res) => {
    const id = req.params.id
    const user = await getUserById(id)
      res.status(200).json({
        result: {
            user
        }
    })
})
export default router
