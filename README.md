# HTTP Server

## Overview
This repository contains a small TypeScript HTTP API built with Express 5, PostgreSQL, and Drizzle ORM.

The service exposes a Chirpy-style API with:
- user registration and login
- chirp creation and reading
- token refresh and revoke
- health, metrics, reset, and webhook endpoints

## Documentation
Full API documentation is in `docs/`:
- [Overview and Setup](./docs/00-overview-and-setup.md)
- [Auth and Users](./docs/01-auth-and-users.md)
- [Chirps](./docs/02-chirps.md)
- [Admin and Webhooks](./docs/03-admin-and-webhooks.md)
- [Errors and Conventions](./docs/04-errors-and-conventions.md)

## Tech Stack
- TypeScript with `strict` mode
- Express 5
- PostgreSQL via `postgres` and `drizzle-orm`
- Drizzle Kit for migrations
- Vitest for tests
- Argon2 and `jsonwebtoken` for authentication

## Project Layout
- `src/index.ts`: app entrypoint and route registration
- `src/api/`: handlers, middleware, JSON helpers
- `src/db/schema.ts`: Drizzle schema
- `src/db/queries/`: database access helpers
- `src/db/migrations/`: SQL migrations
- `src/auth.ts`: auth utilities
- `src/app/`: static files served at `/app`

## Configuration
The app loads `.env` with `process.loadEnvFile()`.

```env
DB_URL=postgres://postgres:postgres@localhost:5432/chirpy
PORT=8080
PLATFORM=dev
SECRET=replace-me
POLKA_KEY=replace-me
```

## Running Locally

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run build
npm start
npm test
```

## Notes for Contributors
- Keep source changes in `src/`; treat `dist/` as generated output
- Match existing TypeScript and naming style
- Add migrations when schema behavior changes
- Do not commit secrets or `.env` values
