    import { DataTypes } from "sequelize";
    import { connection } from "../db.connection.js"

    export const usermodel = connection.define("user", {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        name: {
            type: DataTypes.STRING
        },
        email: {
            type: DataTypes.STRING ,
            validate :{
                isEmail : true
            }
        },
        password: {
            type: DataTypes.STRING
        },
        role: {
            type: DataTypes.ENUM("user" , "admin")
        }
    } , {
        indexes :[{
            fields:["email"] ,
            unique : true
        }]
    })
