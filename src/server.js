import { app } from './app.js';
import { config } from './config/env.js';
import { pool } from './infra/db.js';

const start = async () => {
  try {
    await pool.query('SELECT 1');
    app.listen(config.port, () =>
      console.log(`HTTP on http://127.0.0.1:${config.port}`)
    );
  } catch (e) {
    console.error('DB not ready:', e.message);
    process.exit(1);
  }
};
start();
