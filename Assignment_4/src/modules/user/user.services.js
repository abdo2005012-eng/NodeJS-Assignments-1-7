
import connection from "../../DB/db.connection.js";

export const createStoreManagerService = async () => {

    const createUserQuery = `
        CREATE USER 'store_manager'@'localhost'
        IDENTIFIED BY 'StoreManager123'
    `;

    await connection.query(createUserQuery);

    const grantQuery = `
        GRANT SELECT, INSERT, UPDATE
        ON \`store management api\`.*
        TO 'store_manager'@'localhost'
    `;

    await connection.query(grantQuery);

    return {
        message: "store_manager created successfully"
    };
};

export const revokeUpdateService = async () => {

    const query = `
        REVOKE UPDATE
        ON \`store management api\`.*
        FROM 'store_manager'@'localhost'
    `;

    await connection.query(query);

    return {
        message: "UPDATE permission revoked successfully"
    };
};


export const grantDeleteSalesService = async () => {

    const query = `
        GRANT DELETE
        ON \`store management api\`.sales
        TO 'store_manager'@'localhost'
    `;

    await connection.query(query);

    return {
        message: "DELETE permission granted on sales table"
    };
};
