import express from 'express';
import {GetStock,stockCreate} from '../controllers/StockController.js';

const router=express.Router();

router.get('/stock',GetStock);
router.post('/stock',stockCreate);

export default router;