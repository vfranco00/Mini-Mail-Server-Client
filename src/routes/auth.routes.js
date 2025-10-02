import { Router } from 'express';
import { AuthController } from '../controllers/AuthController.js';
import { auth } from '../middlewares/auth.js';

const r = Router();
r.post('/register', AuthController.register);
r.post('/login',    AuthController.login);
r.get('/me', auth,  AuthController.me);
export default r;
