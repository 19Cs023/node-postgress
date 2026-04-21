import express from 'express';
import { register, login, signout } from '../controllers/auth.controller.js';

const router = express.Router();

router.post('/signup', register);
router.post('/signin', login);
router.get('/signout', signout);

export default router;
