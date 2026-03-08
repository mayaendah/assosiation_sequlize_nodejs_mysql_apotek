import express from 'express';

import cors from 'cors';
import obatRoutes from './routes/obatRoutes.js';
import karyawanRoutes from "./routes/karyawanRoutes.js";
import loginRoutes from'./routes/loginRoutes.js';
import banyakRoutes from "./routes/banyakRoutes.js";
import PembeliRoutes from "./routes/pembeliRoutes.js";

import stockRoutes from "./routes/stockRoutes.js";


const app=express();
app.use(cors());
app.use(express.json());
app.use(obatRoutes)
app.use(loginRoutes)
app.use(banyakRoutes)
app.use(PembeliRoutes)
app.use(karyawanRoutes)
app.use(stockRoutes)

app.listen(5000,()=>{
    console.log('Server is Up and Running');
});

