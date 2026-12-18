# Sessions vs Tokens

> Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself.

## Trade-offs

| Aspect | Stateful Sessions | Stateless Tokens (JWT) |
|---|---|---|
| Where state lives | Server / Redis | Inside the token (client) |
| Instant logout / revoke | Easy (delete Redis key) | Hard before expiry (needs short TTL or denylist) |
| Payload size | Tiny opaque ID (~32 B) | Larger (200–1000+ B on every request) |
| Cross-domain / mobile | Cookies tricky across domains | Easy via `Authorization: Bearer` header |
| Per-request DB/Redis hit | Yes (fast Redis GET) | No (CPU signature verification only) |

## Runnable example

```http
# Session cookie (hardened)
Set-Cookie: sid=9f8a7b...; HttpOnly; Secure; SameSite=Lax; Path=/

# Bearer token
Authorization: Bearer eyJhbGciOiJSUzI1NiIs...
```

## Common pitfalls (watch out)

- **Watch out:** Storing JWTs in localStorage exposes them to any XSS script. For browser apps, prefer HttpOnly + Secure + SameSite cookies (or a BFF pattern).

## Interview questions

<details><summary>How do you immediately revoke a stateless JWT on logout?</summary>
Keep access tokens very short-lived (5–15 min), store refresh tokens in Redis/DB and delete them on logout, and optionally maintain a Redis denylist of revoked `jti` IDs until expiry.
</details>

## Quick recap

- Sessions = tiny cookie, instant revocation, needs shared Redis store.
- Tokens = self-contained, great for microservices/mobile, harder to revoke early.
