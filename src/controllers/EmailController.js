import { EmailService } from '../services/EmailService.js';
const svc = new EmailService();

export const EmailController = {
  async list(req, res) {
    const ownerId = req.user.sub;
    res.json(await svc.list(ownerId));
  },
  async create(req, res) {
    const ownerId = req.user.sub;
    const email = await svc.create(ownerId, req.body);
    res.status(201).json(email);
  },
  async readFlag(req, res) {
    const ownerId = req.user.sub;
    const { id } = req.params;
    const { is_read } = req.body;
    const updated = await svc.markRead(ownerId, id, !!is_read);
    if (!updated) return res.status(404).json({ error: 'Email não encontrado' });
    res.json(updated);
  },
  async remove(req, res) {
    const ownerId = req.user.sub;
    const { id } = req.params;
    const removed = await svc.remove(ownerId, id);
    if (!removed) return res.status(404).json({ error: 'Email não encontrado' });
    res.json({ ok: true });
  }
};
