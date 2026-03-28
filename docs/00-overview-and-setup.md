# Overview and Setup

This project is a small HTTP API called **Chirpy**.
It is built with TypeScript, Express, PostgreSQL, and Drizzle ORM.

## What this API does
- Create users
- Login users
- Create and read chirps
- Refresh and revoke tokens
- Expose health/admin endpoints

## Requirements
- Node.js (use the version from `.nvmrc`)
- PostgreSQL running locally
- A `.env` file

## Environment variables
Create a `.env` file in the project root:

```env
DB_URL=postgres://postgres:postgres@localhost:5432/chirpy
PORT=8080
PLATFORM=dev
SECRET=replace-me
POLKA_KEY=replace-me
```

Meaning:
- `DB_URL`: PostgreSQL connection string
- `PORT`: API port
- `PLATFORM`: must be `dev` to allow `/admin/reset`
- `SECRET`: JWT signing secret
- `POLKA_KEY`: API key used by `/api/polka/webhooks`

## Run the project

```bash
npm install
npm run dev
```

Other useful commands:

```bash
npm run build
npm start
npm test
```

At startup, migrations from `src/db/migrations` are applied automatically.

## Base URL

```text
http://localhost:8080
```

Use your own port if `PORT` is different.

## Auth types used by this API
- **Access token** (JWT): used as `Authorization: Bearer <access-token>`
- **Refresh token**: used as `Authorization: Bearer <refresh-token>`
- **Webhook API key**: used as `Authorization: ApiKey <polka-key>`

## Quick flow
1. Create user: `POST /api/users`
2. Login: `POST /api/login`
3. Create chirp with access token: `POST /api/chirps`
4. Refresh access token when needed: `POST /api/refresh`
