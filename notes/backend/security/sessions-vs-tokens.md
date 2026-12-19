# Sessions vs Tokens

> **Level:** Beginner · Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself.

## In one line

Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself.

## Real-life analogy

A session is a valet parking slip: just a number; the real car details sit in the valet's register. A JWT is a stamped wristband at a concert: it carries your name and VIP badge right on your wrist.

## Why it exists

- **Without it:** Without **Sessions vs Tokens**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Server session**

1. **Ravi's app** → **API** (`Cookie: sid=abc`): The app sends an opaque session id.
2. **API** → **Redis** (`GET sess:abc`): The server looks up Ravi in Redis.
3. **Redis** → **API** (`{user: ravi}`): Deleting this key logs Ravi out on the next request.

**Stateless JWT**

4. **Ravi's app** → **API** (`Bearer token`): The app sends a signed JWT.
5. **API** (`verify signature locally`): No Redis call, fast. But a stolen token works until it expires, so keep it short (15 minutes).

## Small example

```http
# Session cookie (hardened)
Set-Cookie: sid=9f8a7b...; HttpOnly; Secure; SameSite=Lax; Path=/

# Bearer token
Authorization: Bearer eyJhbGciOiJSUzI1NiIs...
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Skipping the basics of **Sessions vs Tokens** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Sessions vs Tokens** locally.
- Copying a snippet from the internet without checking how **Sessions vs Tokens** behaves under real production load.

## Interview corner

<details><summary>How do you immediately revoke a stateless JWT on logout?</summary>
Keep access tokens very short-lived (5–15 min), store refresh tokens in Redis/DB and delete them on logout, and optionally maintain a Redis denylist of revoked jti IDs until expiry.
</details>

<details><summary>Explain Sessions vs Tokens in simple words.</summary>
Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself. Think of it like this: A session is a valet parking slip, just a number; the real car details sit in the valet's register.
</details>

<details><summary>When would you use Sessions vs Tokens in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Sessions store user state on the server (usually Redis) and send an opaque ID cookie; tokens (JWT) carry signed claims inside the token itself.
- Sessions = tiny cookie, instant revocation, needs shared Redis store.
- Tokens = self-contained, great for microservices/mobile, harder to revoke early.
- Storing JWTs in localStorage exposes them to any XSS script. For browser apps, prefer HttpOnly + Secure + SameSite cookies (or a BFF pattern).
- **Watch out:** Skipping the basics of Sessions vs Tokens and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Aspect | Stateful Sessions | Stateless Tokens (JWT) |
|---|---|---|
| Where state lives | Server / Redis | Inside the token (client) |
| Instant logout / revoke | Easy (delete Redis key) | Hard before expiry (needs short TTL or denylist) |
| Payload size | Tiny opaque ID (~32 B) | Larger (200–1000+ B on every request) |
| Cross-domain / mobile | Cookies tricky across domains | Easy via `Authorization: Bearer` header |
| Per-request DB/Redis hit | Yes (fast Redis GET) | No (CPU signature verification only) |

</details>
