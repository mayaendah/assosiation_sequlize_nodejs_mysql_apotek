import Stock from "../models/Stock.js";

export const GetStock = async (req, res) => {
    try {
        const response = await Stock.findAll();
        res.status(200).json(response);
    } catch (error) {
        console.log(error.message);
    }
}

export const stockCreate = async (req, res) => {
    try {
        await Stock.create(req.body);
        res.status(200).json({ 'msg': 'Pembeli created' });
    } catch (error) {
        console.log(error.message);
    }
}