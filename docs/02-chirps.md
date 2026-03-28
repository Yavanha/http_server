# Chirps

All examples use:

```text
http://localhost:8080
```

Chirp object format:

```json
{
  "id": "uuid",
  "createdAt": "2026-03-28T09:10:00.000Z",
  "updatedAt": "2026-03-28T09:10:00.000Z",
  "body": "Hello, Chirpy!",
  "userId": "uuid"
}
```

## GET /api/chirps
Get chirps list.

Auth: none

Query params:
- `authorId` (optional): return chirps for one author
- `sort` (optional): `asc` (default) or `desc` by `createdAt`

Success response: `200 OK`
- returns an array of chirps

Common errors:
- `404` when `authorId` is used and no chirps are found

Examples:

```bash
curl http://localhost:8080/api/chirps
```

```bash
curl "http://localhost:8080/api/chirps?sort=desc"
```

```bash
curl "http://localhost:8080/api/chirps?authorId=<user-id>"
```

## GET /api/chirps/:chirpId
Get one chirp by id.

Auth: none

Path param:
- `chirpId` (required)

Success response: `200 OK`
- returns one chirp object

Common errors:
- `400` missing chirp id
- `404` chirp not found

Example:

```bash
curl http://localhost:8080/api/chirps/<chirp-id>
```

## POST /api/chirps
Create a chirp.

Auth:
- `Authorization: Bearer <access-token>`

Request body:

```json
{
  "body": "My first chirp"
}
```

Success response: `201 Created`
- returns created chirp object

Common errors:
- `400` missing chirp body
- `401` missing/invalid/expired access token

Example:

```bash
curl -X POST http://localhost:8080/api/chirps \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <access-token>" \
  -d '{"body":"My first chirp"}'
```

## DELETE /api/chirps/:chirpId
Delete a chirp.

Auth:
- `Authorization: Bearer <access-token>`

Rule:
- only chirp owner can delete

Path param:
- `chirpId` (required)

Success response: `204 No Content`

Common errors:
- `400` missing chirp id
- `401` missing/invalid/expired access token
- `403` user is not the chirp owner
- `404` chirp not found

Example:

```bash
curl -X DELETE http://localhost:8080/api/chirps/<chirp-id> \
  -H "Authorization: Bearer <access-token>"
```
