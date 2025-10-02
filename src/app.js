import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import authRoutes from './routes/auth.routes.js';
import rootRoutes from './routes/root.routes.js';
import emailRoutes from './routes/email.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const app = express();
app.use(cors());
app.use(express.json());

// UI estática
app.use('/', express.static(path.join(__dirname, '..', 'web')));

// API
app.use('/api/auth', authRoutes);
app.use('/', rootRoutes);           // raiz compatível com cURL de contatos
app.use('/api/emails', emailRoutes);

// health
app.get('/api/health', (_,res)=>res.json({ok:true}));
