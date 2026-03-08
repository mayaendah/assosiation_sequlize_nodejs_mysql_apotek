import { Sequelize } from "sequelize";
import db from "../config/Database.js";

const{DataTypes}=Sequelize;

const Pembeli=db.define('pembelis',{
    no_nota:{
        type:DataTypes.STRING,
        primaryKey:true
    },
    nama:DataTypes.STRING,
    total:DataTypes.INTEGER,
   
},{
    freezeTableName:true
});

export default Pembeli;