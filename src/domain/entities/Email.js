export class Email {
  constructor({ id, owner_id, from_addr, to_addr, subject, body, is_read, created_at }) {
    Object.assign(this, { id, owner_id, from_addr, to_addr, subject, body, is_read, created_at });
  }
}
