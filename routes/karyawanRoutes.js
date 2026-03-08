import express from 'express';
import {Getkaryawan,karyawanCreate} from '../controllers/KaryawanController.js';

const router=express.Router();

router.get('/karyawan',Getkaryawan);
router.post('/karyawan',karyawanCreate);

export default router;