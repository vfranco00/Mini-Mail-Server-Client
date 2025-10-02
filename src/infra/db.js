import pkg from 'pg';
import { config } from '../config/env.js';
const { Pool } = pkg;

export const pool = new Pool({ connectionString: config.dbUrl });
export const query = (text, params) => pool.query(text, params);
