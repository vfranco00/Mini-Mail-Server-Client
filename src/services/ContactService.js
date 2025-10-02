import { ContactRepository } from '../repositories/ContactRepository.js';

export class ContactService {
  constructor(repo = new ContactRepository()) { this.repo = repo; }
  list(ownerId) { return this.repo.list(ownerId); }
  upsert(ownerId, dto) { return this.repo.upsert(ownerId, dto); }
  remove(ownerId, dto) { return this.repo.remove(ownerId, dto); }
  getByName(ownerId, name) { return this.repo.getByName(ownerId, name); }
}
