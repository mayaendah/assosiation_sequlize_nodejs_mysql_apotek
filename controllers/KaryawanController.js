import Karyawan from "../models/Karyawan.js";
import LoginUser from "../models/LoginModel.js";

export const Getkaryawan = async (req, res) => {
    try {
        const response = await Karyawan.findAll({
            attributes:['nik'],
            include:{
                model:LoginUser,
                where:{
                    nik:'1234567890'
                },
                attributes:['username']
            }
        });
        res.status(200).json(response);
    } catch (error) {
        console.log(error.message);
    }
}

export const karyawanCreate = async (req, res) => {
    try {
        await Karyawan.create(req.body);
        res.status(200).json({ 'msg': 'New pembelian created' });
    } catch (error) {
        console.log(error.message);
    }
}