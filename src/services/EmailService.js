import { EmailRepository } from '../repositories/EmailRepository.js';
export class EmailService {
  constructor(repo = new EmailRepository()) { this.repo = repo; }
  list(ownerId) { return this.repo.list(ownerId); }
  create(ownerId, dto) { return this.repo.create(ownerId, dto); }
  markRead(ownerId, id, is_read) { return this.repo.markRead(ownerId, id, is_read); }
  remove(ownerId, id) { return this.repo.remove(ownerId, id); }
}
