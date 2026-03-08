import Pembeli from "../models/PembeliModel.js";

export const pembeliController = async (req, res) => {
    try {
        const response = await Pembeli.findAll();
        res.status(200).json(response );
    } catch (error) {
        console.log(error.message);
    }
}

export const pembeliCreate = async (req, res) => {
    try {
        await Pembeli.create(req.body);
        res.status(200).json({ 'msg': 'Pembeli created' });
    } catch (error) {
        console.log(error.message);
    }
}