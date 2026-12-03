// import connection from "../../DB/db.connection.js"

// export const daleteProductService = async (id) => {
//       const query = `INSERT INTO products(ProductName, Price, StockQuantity, SupplierID) VALUES (? , ? ,? ,?)`
//       const [result] = await connection.query(query , [
//         data.ProductName , // dont forget add data in function
//         data.Price ,
//         data.StockQuantity,
//         data.SupplierID
//       ])
//     }

//     const query = "SELECT *FROM  products"  
//     const [result] = await connection.query(query)  getProductsService
//       return result;

//     const query = "SELECT * FROM products WHERE ProductID = ? "
//     const [result] = await connection.query(query , [id]) 
//     return result;

//     const query = `UPDATE products set
// ProductName = ? ,
// Price = ? ,
// StockQuantity = ? , 
// SupplierID =?
// WHERE ProductID  = ?
// ` ;
//     const [result] = await connection.query(query, [
//         data.ProductName,
//         data.Price,
//         data.StockQuantity,
//         data.SupplierID,
//         id

//     ])
//     return result ;

// const query = `DELETE FROM products WHERE productID = ?`
// const [result] = await connection.query(query , [id])
//    return result  ;
// }












import connection from "../../DB/db.connection.js"




export const createProductService = async (data) => {

    const query = `INSERT INTO products(ProductName, Price, StockQuantity, SupplierID) VALUES (? , ? ,? ,?)`

    const [result] = await connection.query(query, [
        data.ProductName,
        data.Price,
        data.StockQuantity,
        data.SupplierID
    ])

    return result;
}



export const getProductsService = async () => {

    const query = "SELECT *FROM products"

    const [result] = await connection.query(query)

    return result;
}



export const getProductsServicebyid = async (id) => {

    const query = "SELECT * FROM products WHERE ProductID = ? "

    const [result] = await connection.query(query, [id])

    return result;
}



export const updateProductService = async (id, data) => {

    const query = `UPDATE products set
ProductName = ? ,
Price = ? ,
StockQuantity = ? , 
SupplierID =?
WHERE ProductID  = ?
`;

    const [result] = await connection.query(query, [
        data.ProductName,
        data.Price,
        data.StockQuantity,
        data.SupplierID,
        id

    ])

    return result;
}



export const daleteProductService = async (id,) => {

    const query = `DELETE FROM products WHERE productID = ?`

    const [result] = await connection.query(query, [id])

    return result;
}


export const addCategoryService = async () => {
    const query = "ALTER TABLE products ADD COLUMN category VARCHAR(100)"
    const [result] = await connection.query(query)

    return result;
}

export const removeCategoryService = async () => {

    const query = `
        ALTER TABLE products
        DROP COLUMN Category
    `;

    const [result] = await connection.query(query);

    return result;
}

export const makeProductNameNotNullService = async () => {

    const query = `
        ALTER TABLE products
        MODIFY COLUMN ProductName VARCHAR(255) NOT NULL
    `;

    const [result] = await connection.query(query);

    return result;
};

export const updateBreadPriceService = async () => {

    const query = `
        UPDATE products
        SET Price = 25.00
        WHERE ProductName = 'Bread'
    `;

    const [result] = await connection.query(query);

    return result;
};

export const deleteEggsService = async () => {

    const query = `
        DELETE FROM products
        WHERE ProductName = 'Eggs'
    `;

    const [result] = await connection.query(query);

    return result;
};

export const getHighestStockProductService = async () => {
    const query = `SELECT * FROM products ORDER BY StockQuantity DESC LIMIT 1`
    const [result] = await connection.query(query);
    return result;
}


export const getAllSalesService = async () => {
    const query = `SELECT products.ProductName , sales.Quantity , sales.SaleDate 
    FROM sales JOIN products 
    ON sales.ProductID = products.ProductID;
    `
    const [result] = await connection.query(query);
    return result;
}
