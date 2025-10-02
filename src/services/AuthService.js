import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';
import { UserRepository } from '../repositories/UserRepository.js';
import { compare, hash } from '../infra/hash.js';

export class AuthService {
  constructor(userRepo = new UserRepository()) { this.userRepo = userRepo; }

  async register({ name, email, password }) {
    const exists = await this.userRepo.findByEmail(email);
    if (exists) throw new Error('Email já registrado');
    const password_hash = await hash(password);
    const user = await this.userRepo.create({ name, email, password_hash });
    return this._tokenize(user);
  }

  async login({ email, password }) {
    const user = await this.userRepo.findByEmail(email);
    if (!user) throw new Error('Credenciais inválidas');
    const ok = await compare(password, user.password_hash);
    if (!ok) throw new Error('Credenciais inválidas');
    return this._tokenize(user);
  }

  _tokenize(user) {
    const payload = { sub: user.id, name: user.name, email: user.email };
    const token = jwt.sign(payload, config.jwtSecret, { expiresIn: '2h' });
    return { token, user: payload };
  }
}
