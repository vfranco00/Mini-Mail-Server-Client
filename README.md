# Mini-Mail (Node.js + Express + PostgreSQL + Docker)

Mini cliente/servidor de e-mails no estilo **arquitetura baseada em recursos**, seguindo **SOLID** com camadas (controllers → services → repositories → infra/config).

## Stack
- Node.js (Express, pg, bcrypt, jsonwebtoken, dotenv, cors)
- PostgreSQL (Docker)
- UI estática simples (HTML + JS) servida pelo Express

## Rodar
```bash
docker compose up -d
npm install
export $(cat .env | xargs)    # no Windows use set/PowerShell
npm run migrate
npm run dev
# http://127.0.0.1:5000
```

> Dica: registre um usuário via `/api/auth/register` (ou use a UI **Registrar**) e depois faça login.

## Endpoints essenciais
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Contatos (compatível com seus cURL na raiz `/`): `GET /?name=...`, `POST /`, `PUT /`, `DELETE /` (todas **com Bearer JWT**)
- Emails: `GET /api/emails`, `POST /api/emails`, `PATCH /api/emails/:id/read`, `DELETE /api/emails/:id`

## cURL (exemplo)
```bash
# 1) Login
TOKEN=$(curl -s -H "Content-Type: application/json"   -XPOST http://127.0.0.1:5000/api/auth/login   -d '{"email":"user@demo.com","password":"123456"}' | jq -r .token)

# 2) Contatos
curl -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN"   -XGET "http://127.0.0.1:5000/?name=charles"

curl -H "Content-Type: application/json" -H "Authorization: Bearer $TOKEN"   -XPOST http://127.0.0.1:5000/   -d '{"name":"teste","email":"teste@email.com"}'
```

## Estrutura
```
mini-mail/
├─ docker-compose.yml
├─ .env
├─ package.json
├─ README.md
├─ migrations/
│  ├─ 001_init.sql
│  └─ 002_seed.sql
├─ src/
│  ├─ app.js
│  ├─ server.js
│  ├─ config/env.js
│  ├─ infra/{db.js,hash.js}
│  ├─ domain/entities/{Contact.js,Email.js}
│  ├─ repositories/{UserRepository.js,ContactRepository.js,EmailRepository.js}
│  ├─ services/{AuthService.js,ContactService.js,EmailService.js}
│  ├─ controllers/{AuthController.js,RootController.js,EmailController.js}
│  ├─ routes/{auth.routes.js,root.routes.js,email.routes.js}
│  └─ middlewares/auth.js
└─ web/{index.html,app.js}
```

## Notas de Arquitetura (recursos)
- Recurso **contacts** está mapeado na **raiz** `/` para atender os cURL fornecidos (GET/POST/PUT/DELETE).
- Recurso **emails** em `/api/emails` e **usuário** em `/api/auth/me`.
- **Stateless** via JWT por requisição.
- **SOLID**: SRP nas camadas, DIP (controllers → services → repositories), OCP para repositorios (DB swapável).
