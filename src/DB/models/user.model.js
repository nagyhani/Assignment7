import { DataTypes } from "sequelize";
import { sequelize } from "../connection.js";


export const userModel = sequelize.define("user" ,{
    name : {
        type : DataTypes.STRING,
        allowNull : false,
        
    },
    email :{
        type : DataTypes.STRING,
        unique : true,
        allowNull : false,
        validate : {
            isEmail : true
        }
    },
    password : {
        type : DataTypes.STRING,
        allowNull : false,
        validate :{
            checkPasswordLength(value){
                if(value < 6){
                    throw new Error("password must be more than 6 characters" , {cause : {status : 400}})
                }
            }
        }
    },
    role : {
        type :DataTypes.ENUM("user" ,"admin"),
    }
},{})


userModel.addHook('beforeCreate' , 'checkNameLength' ,(user)=>{
    if(user.name && user.name.length < 2){
         throw new Error("name must be more than 2 characters" , {cause : {status : 400}})
    }
})