import { Sequelize } from "sequelize";
import db from "../config/Database.js";

const{DataTypes}=Sequelize;

const Stock=db.define('stoks',{
    stock:DataTypes.INTEGER,
    harga:DataTypes.INTEGER
},
{
    freezeTableName:true
});

export default Stock;