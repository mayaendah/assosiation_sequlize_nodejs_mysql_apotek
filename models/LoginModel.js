import { Sequelize } from "sequelize";
import db from "../config/Database.js";
import Karyawan from "./Karyawan.js";

const{DataTypes}=Sequelize;

const LoginUser=db.define('logins',{
    username:DataTypes.STRING,
    password:DataTypes.STRING
},{
    freezeTableName:true
});



export default LoginUser;

// (async()=>{
//        await db.sync({force:true,alter:true})
//     }
// )();