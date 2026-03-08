import { Sequelize } from "sequelize";
import db from "../config/Database.js";

const{DataTypes}=Sequelize;

const BanyakBeli=db.define('banyaks',{
    banyak:DataTypes.INTEGER,
},{
    freezeTableName:true
});

export default BanyakBeli;