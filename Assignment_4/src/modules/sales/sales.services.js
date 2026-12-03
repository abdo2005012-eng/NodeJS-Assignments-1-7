import connection from "../../DB/db.connection.js";

export const createSaleService = async(data)=>{
const query = "INSERT INTO sales(ProductID, Quantity, SaleDate) VALUES(? , ? ,?)"
const [result] = await connection.query(query , [
    data.ProductID ,
    data.Quantity,
    data.SaleDate
])
return result
}

export const GetAllSales = async()=>{
const query = "SELECT * FROM sales "
const [result] = await connection.query(query)
return result 
}

export const getSalesByProductService =async(id)=>{
const query = "SELECT * FROM sales WHERE ProductID  = ?"
const [result] = await connection.query(query , [id])
return result;
} 

export const getTotalQuantitySoldService  =async()=>{
const query = " SELECT ProductID , SUM(Quantity) as TotalQuantitySold FROM sales  GROUP BY ProductID "
const [result] = await connection.query(query)
return result;
}

export const getNeverSoldProductsService   =async()=>{
const query = `SELECT products.* FROM products LEFT JOIN sales 
ON products.ProductID = sales.ProductID WHERE sales.ProductID IS NULL`
const [result] = await connection.query(query)
return result;
}
