import {  DataTypes , Model } from "sequelize";
import { connection } from "../db.connection.js";
import { usermodel } from "./users.js";

export class PostModel extends Model{}

PostModel.init({
id : {
    type : DataTypes.INTEGER ,
    autoIncrement : true,
    primaryKey : true
} ,
title :{
    type :DataTypes.STRING
},
content :{
    type : DataTypes.TEXT
},
userid :{
    type : DataTypes.INTEGER
}
},{
sequelize : connection ,
modelName : "post" ,
    paranoid: true 
})

usermodel.hasMany(PostModel ,{
    foreignKey : "userid"
})
PostModel.belongsTo(usermodel ,{
    foreignKey : "userid"
})
