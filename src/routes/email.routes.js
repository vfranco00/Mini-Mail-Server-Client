import { Router } from 'express';
import { EmailController } from '../controllers/EmailController.js';
import { auth } from '../middlewares/auth.js';

const r = Router();
r.use(auth);
r.get('/', EmailController.list);
r.post('/', EmailController.create);
r.patch('/:id/read', EmailController.readFlag);
r.delete('/:id', EmailController.remove);
export default r;
