import { query } from '../infra/db.js';

export class UserRepository {
  async findByEmail(email) {
    const { rows } = await query('SELECT * FROM users WHERE email=$1', [email]);
    return rows[0] || null;
  }
  async create({ name, email, password_hash }) {
    const { rows } = await query(
      'INSERT INTO users (name,email,password_hash) VALUES ($1,$2,$3) RETURNING *',
      [name, email, password_hash]
    );
    return rows[0];
  }
  async findById(id) {
    const { rows } = await query('SELECT * FROM users WHERE id=$1', [id]);
    return rows[0] || null;
  }
}
