export class Contact {
  constructor({ id, owner_id, name, email }) {
    Object.assign(this, { id, owner_id, name, email });
  }
}
