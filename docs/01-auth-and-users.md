# Auth and Users

All examples use:

```text
http://localhost:8080
```

## POST /api/users
Create a new user.

Auth: none

Request body:

```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

Success response: `201 Created`

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "createdAt": "2026-03-28T09:00:00.000Z",
  "updatedAt": "2026-03-28T09:00:00.000Z",
  "isChirpyRed": false
}
```

Common errors:
- `400` invalid email or missing password

Example:

```bash
curl -X POST http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"secret123"}'
```

## POST /api/login
Login with email/password.

Auth: none

Request body:

```json
{
  "email": "user@example.com",
  "password": "secret123"
}
```

Success response: `200 OK`

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "createdAt": "2026-03-28T09:00:00.000Z",
  "updatedAt": "2026-03-28T09:00:00.000Z",
  "token": "jwt-access-token",
  "refreshToken": "hex-refresh-token",
  "isChirpyRed": false
}
```

Common errors:
- `400` invalid email or missing password
- `401` wrong credentials or unknown email

Example:

```bash
curl -X POST http://localhost:8080/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"secret123"}'
```

## PUT /api/users
Update current user email and password.

Auth:
- `Authorization: Bearer <access-token>`

Request body:

```json
{
  "email": "new@example.com",
  "password": "new-secret"
}
```

Success response: `200 OK`

```json
{
  "id": "uuid",
  "email": "new@example.com",
  "createdAt": "2026-03-28T09:00:00.000Z",
  "updatedAt": "2026-03-28T10:00:00.000Z",
  "hashedPassword": "argon2-hash",
  "isChirpyRed": false
}
```

Common errors:
- `400` invalid email or missing password
- `401` missing/invalid/expired access token

Example:

```bash
curl -X PUT http://localhost:8080/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <access-token>" \
  -d '{"email":"new@example.com","password":"new-secret"}'
```

## POST /api/refresh
Get a new access token from a refresh token.

Auth:
- `Authorization: Bearer <refresh-token>`

Request body: none

Success response: `200 OK`

```json
{
  "token": "new-jwt-access-token"
}
```

Common errors:
- `401` missing refresh token
- `401` invalid refresh token
- `401` revoked refresh token
- `401` expired refresh token

Example:

```bash
curl -X POST http://localhost:8080/api/refresh \
  -H "Authorization: Bearer <refresh-token>"
```

## POST /api/revoke
Revoke a refresh token.

Auth:
- `Authorization: Bearer <refresh-token>`

Request body: none

Success response: `204 No Content`

Common errors:
- `401` missing token header

Example:

```bash
curl -X POST http://localhost:8080/api/revoke \
  -H "Authorization: Bearer <refresh-token>"
```
