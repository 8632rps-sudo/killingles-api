# killingles-api

API Node.js + Express + Sequelize para o curso Killingles.

## Funcionalidades
- Autenticação JWT (`/api/auth/register`, `/api/auth/login`, `/api/auth/me`)
- Planos e assinaturas (`/api/plans`, `/api/subscriptions` com suporte a `pix`, `paypal`, `google_play`)
- Aulas e progresso do aluno (`/api/lessons`, `/api/lessons/:id/complete`)
- Documentação Swagger em `/api-docs`

## Como rodar
```bash
cp .env.example .env
npm install
npm run dev
```

## Testes
```bash
npm test
```
