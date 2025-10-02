import { Router } from 'express';
import { RootController } from '../controllers/RootController.js';
import { auth } from '../middlewares/auth.js';

const r = Router();
r.get('/',    auth, RootController.get);
r.post('/',   auth, RootController.post);
r.put('/',    auth, RootController.put);
r.delete('/', auth, RootController.del);
export default r;
