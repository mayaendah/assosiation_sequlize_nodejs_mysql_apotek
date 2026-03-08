import LoginUser from "../models/LoginModel.js";

export const loginController = async (req, res) => {
    try {
        const response = await LoginUser.findAll();
        res.status(200).json(response );
    } catch (error) {
        console.log(error.message);
    }
}

export const loginCreate = async (req, res) => {
    try {
        await LoginUser.create(req.body);
        res.status(200).json({ 'msg': 'New Login created' });
    } catch (error) {
        console.log(error.message);
    }
}