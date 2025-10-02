import { query } from '../infra/db.js';

export class ContactRepository {
  async getByName(ownerId, name) {
    const { rows } = await query('SELECT * FROM contacts WHERE owner_id=$1 AND name=$2', [ownerId, name]);
    return rows[0] || null;
  }
  async list(ownerId) {
    const { rows } = await query('SELECT * FROM contacts WHERE owner_id=$1 ORDER BY name', [ownerId]);
    return rows;
  }
  async upsert(ownerId, { name, email }) {
    const { rows } = await query(
      `INSERT INTO contacts (owner_id,name,email)
       VALUES ($1,$2,$3)
       ON CONFLICT (owner_id, name)
       DO UPDATE SET email=EXCLUDED.email
       RETURNING *`,
      [ownerId, name, email]
    );
    return rows[0];
  }
  async remove(ownerId, { name, email }) {
    const { rows } = await query(
      'DELETE FROM contacts WHERE owner_id=$1 AND name=$2 AND email=$3 RETURNING *',
      [ownerId, name, email]
    );
    return rows[0] || null;
  }
}
