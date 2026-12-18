# HTTP Methods & Status Codes

> Use exact HTTP methods and status codes so clients, browsers, caches and retries behave reliably without custom hacks.

## Methods

| Method | Safe? | Idempotent? | Typical status |
|---|---|---|---|
| `GET` | Yes | Yes | `200`, `404` |
| `POST` | No | **No** | `201`, `202`, `400`, `409` |
| `PUT` | No | Yes | `200`, `204` |
| `PATCH` | No | Usually no | `200` |
| `DELETE` | No | Yes | `204`, `404` |

## Status codes to memorize

`200 OK` · `201 Created` · `202 Accepted` · `204 No Content` · `301/302 Redirect` · `304 Not Modified` · `400 Bad Request` · `401 Unauthorized` · `403 Forbidden` · `404 Not Found` · `409 Conflict` · `422 Unprocessable Entity` · `429 Too Many Requests` · `500 Internal Error` · `502 Bad Gateway` · `503 Service Unavailable` · `504 Gateway Timeout`.

## Runnable example

```http
HTTP/1.1 201 Created
Location: /v1/orders/42
Content-Type: application/json

{"id": 42, "status": "PENDING"}
```

## Common pitfalls (watch out)

- **Watch out:** Avoid returning 200 OK with { "error": "not found" } — it breaks HTTP monitoring, CDN caching and automatic retry logic.

## Interview questions

<details><summary>What is the difference between PUT and PATCH?</summary>
PUT replaces the entire resource (omitted fields reset to defaults). PATCH applies a partial update to only the provided fields.
</details>

## Quick recap

- Safe = no side effects (GET). Idempotent = same result if repeated (GET, PUT, DELETE).
- 4xx = caller's fault; 5xx = server's fault (safe to retry with backoff).
