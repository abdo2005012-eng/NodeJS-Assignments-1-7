import express from "express";
import productroute from "./src/modules/product/product.controller.js"
import supplierRoute from "./src/modules/suppliers/suppliers.controller.js";
import salesroute from "./src/modules/sales/sales.controller.js"
import userroute from "./src/modules/user/user.controler.js"
const app = express()
app.use(express.json())
import connection from "./src/DB/db.connection.js";
app.use(productroute);
app.use(supplierRoute);
app.use(salesroute);
app.use(userroute)
app.listen(3000, () => {
    console.log("srever is running sucssefuly");

})
