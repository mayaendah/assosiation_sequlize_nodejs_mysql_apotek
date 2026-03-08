import express from 'express';
import {pembeliController,pembeliCreate} from '../controllers/PembeliController.js';

const router=express.Router();

router.get('/pembeli',pembeliController);
router.get('/pembeli',pembeliCreate);

export default router;