import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";
import { userModel } from "./user.model.js";
import { postModel } from "./post.model.js";


export const commentModel = sequelize.define("comment" ,{
    content : {
        type : DataTypes.TEXT,
        allowNull : false
    },

    postId : {
     type: DataTypes.INTEGER,
    allowNull: false,
    },
    userId : {
    type: DataTypes.INTEGER,
    allowNull: false,
    }
},{paranoid : true})

userModel.hasMany(commentModel)
commentModel.belongsTo(userModel)

postModel.hasMany(commentModel)
commentModel.belongsTo(postModel)