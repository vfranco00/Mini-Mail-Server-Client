import { ContactService } from '../services/ContactService.js';
const svc = new ContactService();

export const RootController = {
  async get(req, res) {
    const ownerId = req.user?.sub;
    const { name } = req.query;
    if (name) {
      const c = await svc.getByName(ownerId, name);
      return res.json(c || {});
    }
    const list = await svc.list(ownerId);
    res.json(list);
  },
  async post(req, res) {
    const ownerId = req.user?.sub;
    const { name, email } = req.body;
    const c = await svc.upsert(ownerId, { name, email });
    res.status(201).json(c);
  },
  async put(req, res) {
    const ownerId = req.user?.sub;
    const { name, email } = req.body;
    const c = await svc.upsert(ownerId, { name, email });
    res.json(c);
  },
  async del(req, res) {
    const ownerId = req.user?.sub;
    const { name, email } = req.body;
    const removed = await svc.remove(ownerId, { name, email });
    if (!removed) return res.status(404).json({ error: 'Contato não encontrado' });
    res.json({ ok: true, removed });
  }
};
