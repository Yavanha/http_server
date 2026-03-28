# Errors and Conventions

## Error response format
Most errors return JSON like this:

```json
{
  "error": "message"
}
```

## Status codes used
- `200 OK`: successful request
- `201 Created`: resource created
- `204 No Content`: success with empty body
- `400 Bad Request`: invalid request data
- `401 Unauthorized`: missing/invalid auth data
- `403 Forbidden`: authenticated but not allowed
- `404 Not Found`: resource does not exist
- `500 Internal Server Error`: unexpected server error

## Headers used in this API
- JSON requests:

```http
Content-Type: application/json
```

- Access token auth:

```http
Authorization: Bearer <access-token>
```

- Refresh token auth:

```http
Authorization: Bearer <refresh-token>
```

- Webhook API key auth:

```http
Authorization: ApiKey <polka-key>
```

## Notes
- Missing or malformed auth headers are treated as `401` errors.
- Some endpoints return plain text or HTML (`/api/healthz`, `/admin/metrics`) instead of JSON.
- For `204` responses, do not expect a response body.
