import { Sequelize } from "sequelize";

export const sequelize = new Sequelize('Assignment 7', 'root', '', {
  host: 'localhost',
  dialect: "mysql"
});


export const DBconnection = async ()=>{
    try {
        await sequelize.authenticate()
        console.log("DB connected sucessfully");
        
    } catch (error) {
        console.log("DB failed to connect");
         }
}

export const DBSync = async ()=>{
    try {
        await sequelize.sync()
        console.log("DB sync sucessfully");
        
    } catch (error) {
        console.log("DB failed to sync");
         }
}