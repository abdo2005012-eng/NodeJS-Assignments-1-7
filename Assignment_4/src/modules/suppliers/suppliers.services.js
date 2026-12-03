import connection from "../../DB/db.connection.js";


export const createSupplierService = async (data) => {

    const query = `
        INSERT INTO suppliers (SupplierName, ContactNumber)
        VALUES (?, ?)
    `;

    const [result] = await connection.query(query, [
        data.SupplierName,
        data.ContactNumber
    ]);

    return result;
};



export const getSuppliersService = async () => {

    const query = `
        SELECT * FROM suppliers
    `;

    const [result] = await connection.query(query);

    return result;
};


export const getSupplierByIdService = async (id) => {

    const query = `
        SELECT * FROM suppliers
        WHERE SupplierID = ?
    `;

    const [result] = await connection.query(query, [id]);

    return result;
};



export const updateSupplierService = async (id, data) => {

    const query = `
        UPDATE suppliers
        SET SupplierName = ?, ContactNumber = ?
        WHERE SupplierID = ?
    `;

    const [result] = await connection.query(query, [
        data.SupplierName,
        data.ContactNumber,
        id
    ]);

    return result;
};



export const deleteSupplierService = async (id) => {

    const query = `
        DELETE FROM suppliers
        WHERE SupplierID = ?
    `;

    const [result] = await connection.query(query, [id]);

    return result;
};
export const changeContactNumberService  = async()=>{
    const query = "ALTER TABLE suppliers MODIFY COLUMN ContactNumber VARCHAR(15)"
     const [result] = await connection.query(query);

    return result;
}


export const addSupplierService = async(data)=>{
    const query = `
    INSERT INTO suppliers (SupplierName, ContactNumber)
    VALUES(? , ?)`
    const [result] = await connection.query(query , [
        data.SupplierName ,
        data.ContactNumber,
    ]);
    return result;
}

export const getSuppliersStartingWithFService = async()=>{
    const query = "SELECT * FROM suppliers WHERE SupplierName LIKE 'f%' " ;
    const result = await connection.query(query)
    return result
}
