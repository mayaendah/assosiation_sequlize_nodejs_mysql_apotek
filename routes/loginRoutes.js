import express from 'express';
import {loginController,loginCreate} from '../controllers/LoginController.js';

const router=express.Router();

router.get('/login',loginController);
router.post('/login',loginCreate);

export default router;