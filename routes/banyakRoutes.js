import express from 'express';
import {banyakController,banyakCreate} from '../controllers/BanyakController.js';

const router=express.Router();

router.get('/banyak',banyakController);
router.post('/banyak',banyakCreate);

export default router;