import { AuthService } from '../services/AuthService.js';
import { UserRepository } from '../repositories/UserRepository.js';

const svc = new AuthService(new UserRepository());

export const AuthController = {
  async register(req, res) {
    try {
      const { name, email, password } = req.body;
      const out = await svc.register({ name, email, password });
      res.json(out);
    } catch (e) { res.status(400).json({ error: e.message }); }
  },
  async login(req, res) {
    try {
      const { email, password } = req.body;
      const out = await svc.login({ email, password });
      res.json(out);
    } catch (e) { res.status(400).json({ error: e.message }); }
  },
  async me(req, res) {
    res.json({ user: req.user });
  }
};
