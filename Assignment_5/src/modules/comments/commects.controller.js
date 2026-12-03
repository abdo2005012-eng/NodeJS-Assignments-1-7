import { Router } from "express";
const router = Router()
import { bulkofComments } from "./commects.services.js"
import {
    updatecomment,
    findOrCreate,
    searchcomments
} from "./commects.services.js";
router.post("/create", async (req, res) => {
    const body = req.body
    const data = await bulkofComments(body)
    res.status(200).json({
        result: {
            data
        }
    })
})
router.patch("/update/:id", async (req, res) => {
    console.log("comments router loaded");
    const id = req.params.id
    const body = req.body
    const result = await updatecomment(id, body)
    res.status(200).json({
        data: {
            result
        }
    })
})

router.post("/findorcreate", async (req, res) => {
    const body = req.body
    const result = await findOrCreate(body)
    res.status(200).json({
        data: {
            result
        }
    })
})

router.get("/searchcomments", async (req, res) => {
    const word = req.query.word
    const result = await searchcomments(word)
    res.status(200).json({
        data: {
            result
        }
    })
})


router.get("/newestcomments/:postid", async (req, res) => {

    const postid = req.params.postid;

    const result = await getnewestcomments(postid);

    res.status(200).json({
        data: {
            result
        }
    });

});


router.get("/commentdetails/:id", async (req, res) => {

    const id = req.params.id;

    const result = await getcommentdetails(id);

    res.status(200).json({
        data: {
            result
        }
    });

});


export default router
