import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";
import { userModel } from "./user.model.js";


export const postModel = sequelize.define("post" ,{
    title : {
        type : DataTypes.STRING,
        allowNull : false
    },

    content : {
        type : DataTypes.TEXT,
        allowNull : false
    },

    userId : {
         type: DataTypes.INTEGER,
    allowNull: false,
    }
},{paranoid : true})

userModel.hasMany(postModel,{ foreignKey: "userId" })
postModel.belongsTo(userModel,{ foreignKey: "userId" })