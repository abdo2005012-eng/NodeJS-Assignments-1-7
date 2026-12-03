import express from "express"
const app = express()
app.use(express.json())
import router from "./src/modules/users/users.controller.js"
import {syncdatabase , testconnection ,  }from "./src/DB/db.connection.js"

import postrouter from "./src/modules/posts/posts.controller.js"
import commentrouter from "./src/modules/comments/commects.controller.js"
const startServer = async()=>{
    await testconnection()
    await syncdatabase()
    app.use(router);   
    app.use(postrouter)
    app.use(commentrouter) 
    app.listen(3000 , ()=>{
        console.log("server is running");
        
    })
}

startServer()
