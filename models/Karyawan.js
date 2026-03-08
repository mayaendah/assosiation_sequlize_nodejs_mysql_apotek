import { Sequelize } from "sequelize";
import db from "../config/Database.js";
import LoginUser from "./LoginModel.js";

const{DataTypes}=Sequelize;

const Karyawan=db.define('karyawans',{
    nik:{
        type: DataTypes.STRING,
        primaryKey: true
    },
    nama:DataTypes.STRING,
    alamat:DataTypes.STRING,
    bagian:DataTypes.STRING,
},{
    freezeTableName:true
});

Karyawan.hasMany(LoginUser,{
    foreignKey:{
        name:'nik'
    }
});
LoginUser.belongsTo(Karyawan,{
    foreignKey:{
        name:'nik'
    }
});

export default Karyawan;

// (async()=>{
//        await db.sync({force:true,alter:true})
//     }
// )();