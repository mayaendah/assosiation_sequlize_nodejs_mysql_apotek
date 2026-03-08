import Obat from "../models/Obat.js";

export const GetObats = async (req, res) => {
    try {
        const retObat = await Obat.findAll();
        res.status(200).json(retObat );
    } catch (error) {
        console.log(error.message);
    }
}

export const obatCreate = async (req, res) => {
    try {
        await Obat.create(req.body);
        res.status(200).json({ 'msg': 'Obat created' });
    } catch (error) {
        console.log(error.message);
    }
}

