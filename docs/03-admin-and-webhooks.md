# Admin and Webhooks

All examples use:

```text
http://localhost:8080
```

## GET /api/healthz
Readiness check.

Auth: none

Request body: none

Success response: `200 OK`

```text
OK
```

Example:

```bash
curl http://localhost:8080/api/healthz
```

## GET /admin/metrics
Get a small admin HTML page with file server hits.

Auth: none

Request body: none

Success response: `200 OK`
- content type: `text/html`
- body example:

```html
<html>
  <body>
    <h1>Welcome, Chirpy Admin</h1>
    <p>Chirpy has been visited 3 times!</p>
  </body>
</html>
```

Example:

```bash
curl http://localhost:8080/admin/metrics
```

## POST /admin/reset
Delete all users (and related data by cascade).

Auth: none

Request body: none

Success response: `200 OK`

Common errors:
- `403` when `PLATFORM` is not `dev`

Example:

```bash
curl -X POST http://localhost:8080/admin/reset
```

## POST /api/polka/webhooks
Webhook endpoint used to upgrade a user to Chirpy Red.

Auth:
- `Authorization: ApiKey <polka-key>`

Request body:

```json
{
  "event": "user.upgraded",
  "data": {
    "userId": "uuid"
  }
}
```

Behavior:
- if event is `user.upgraded`, the user becomes `isChirpyRed: true`
- other event values are ignored

Success response: `204 No Content`

Common errors:
- `401` missing/invalid API key
- `404` user not found when event is `user.upgraded`

Example:

```bash
curl -X POST http://localhost:8080/api/polka/webhooks \
  -H "Content-Type: application/json" \
  -H "Authorization: ApiKey <polka-key>" \
  -d '{"event":"user.upgraded","data":{"userId":"<user-id>"}}'
```
