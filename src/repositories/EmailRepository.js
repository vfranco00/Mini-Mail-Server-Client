import { query } from '../infra/db.js';

export class EmailRepository {
  async list(ownerId) {
    const { rows } = await query(
      'SELECT * FROM emails WHERE owner_id=$1 ORDER BY created_at DESC',
      [ownerId]
    );
    return rows;
  }
  async create(ownerId, { from_addr, to_addr, subject, body }) {
    const { rows } = await query(
      `INSERT INTO emails (owner_id, from_addr, to_addr, subject, body)
       VALUES ($1,$2,$3,$4,$5) RETURNING *`,
      [ownerId, from_addr, to_addr, subject, body]
    );
    return rows[0];
  }
  async markRead(ownerId, id, is_read=true) {
    const { rows } = await query(
      'UPDATE emails SET is_read=$1 WHERE id=$2 AND owner_id=$3 RETURNING *',
      [is_read, id, ownerId]
    );
    return rows[0] || null;
  }
  async remove(ownerId, id) {
    const { rows } = await query(
      'DELETE FROM emails WHERE id=$1 AND owner_id=$2 RETURNING *',
      [id, ownerId]
    );
    return rows[0] || null;
  }
}
