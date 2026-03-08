import express from 'express';
import {GetObats,obatCreate} from '../controllers/ObatController.js';

const router=express.Router();

router.get('/obats',GetObats);
router.post('/obats',obatCreate);


export default router;