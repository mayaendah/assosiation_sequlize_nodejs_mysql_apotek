import { Sequelize } from "sequelize";  
import db from "../config/Database.js";
import Stock from "./Stock.js";
import BanyakBeli from "./BanyakModel.js";
import Pembeli from "./PembeliModel.js";

const{DataTypes}=Sequelize;

const Obat=db.define('obats',{
    kode_obat:{
        type:DataTypes.STRING,
        primaryKey:true
    },
    nama:DataTypes.STRING,
    jenis:DataTypes.STRING,
    keluhan:DataTypes.STRING
},{
    freezeTableName:true
});

Obat.hasMany(Stock,{
    foreignKey:'kode_obat'
});
Stock.belongsTo(Obat,{
     foreignKey:'kode_obat'
});

Obat.hasMany(BanyakBeli,{
    foreignKey:'kode_obat'
});
BanyakBeli.belongsTo(Obat,{
     foreignKey:'kode_obat'
});

Pembeli.hasMany(BanyakBeli,{
     foreignKey:'no_nota'
});
BanyakBeli.belongsTo(Pembeli,{
    foreignKey:'no_nota'
});


export default Obat;

(async()=>{
       await db.sync({force:true,alter:true})
    }
)();