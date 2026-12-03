import { DataTypes, Model } from "sequelize";
import {connection} from "../db.connection.js"
import { usermodel } from "./users.js";
import { PostModel } from "./post.js";

export class commentmodel extends Model { }

commentmodel.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    content: {
        type: DataTypes.TEXT
    },
    postid: {
        type: DataTypes.INTEGER
    },
    userid: {
        type: DataTypes.INTEGER
    }

}, {
    sequelize: connection ,
    modelName : "comment"
})

PostModel.hasMany(commentmodel , {
    foreignKey : "postid"
})
commentmodel.belongsTo(PostModel , {
    foreignKey : "postid"
})

usermodel.hasMany(commentmodel , {
    foreignKey : "userid"
})
commentmodel.belongsTo(usermodel , {
    foreignKey : "userid"
})
