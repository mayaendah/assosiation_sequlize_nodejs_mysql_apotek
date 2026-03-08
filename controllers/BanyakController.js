import BanyakBeli from "../models/BanyakModel.js";

export const banyakController = async (req, res) => {
    try {
        const response = await BanyakBeli.findAll();
        res.status(200).json(response );
    } catch (error) {
        console.log(error.message);
    }
}

export const banyakCreate = async (req, res) => {
    try {
        await BanyakBeli.create(req.body);
        res.status(200).json({ 'msg': 'New pembelian created' });
    } catch (error) {
        console.log(error.message);
    }
}