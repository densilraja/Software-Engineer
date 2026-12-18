# Spring Security & JWT

> **Level:** Intermediate · Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## In one line

Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Spring Security & JWT**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client app** → **Auth server** (`login (OIDC)`): The user signs in at the identity provider.
2. **Auth server** → **Client app** (`access JWT (15 min) + refresh`): The token is signed with the IdP's private key.
3. **Client app** → **Security filter chain** (`GET /api/orders · Bearer eyJ…`): Every request carries the token; no server session.
4. **Security filter chain** → **JWKS** (`verify signature (kid k1)`): The public key is fetched once and cached.
5. **Security filter chain** (`exp, iss, aud ok`): Claims are validated.
6. **Security filter chain** → **SecurityContext** (`set Authentication`): Roles from the token become GrantedAuthorities.

## Small example

```bash
# Minimal example: Spring Security & JWT
TOKEN=$(curl -s -X POST localhost:8080/api/auth/login -H 'Content-Type: application/json' \
        -d '{"username":"asha","password":"secret"}' | jq -r .access_token)
curl -H "Authorization: Bearer $TOKEN" localhost:8080/api/orders
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Signed, **not encrypted**: never put secrets inside.
- Skipping the basics of **Spring Security & JWT** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Security & JWT** locally.

## Interview corner

<details><summary>Why disable CSRF for a JWT API?</summary>
CSRF exploits cookies sent automatically by browsers. A bearer token in a header isn't sent automatically, so CSRF doesn't apply; keep it enabled for cookie-based sessions.
</details>

<details><summary>How do you revoke a JWT?</summary>
Keep access tokens short-lived, revoke refresh tokens, or maintain a deny-list of token ids (jti) checked on each request.
</details>

<details><summary>401 vs 403?</summary>
401: not authenticated (missing/invalid credentials). 403: authenticated but lacking permission.
</details>

## Quick revision

- **What it is:** Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.
- Security = filter chain + SecurityContext.
- Stateless JWT: verify signature and claims on every request.
- 401 for who, 403 for what; hash passwords with BCrypt/Argon2.
- Signed, **not encrypted**: never put secrets inside.

<details><summary>Quick comparison table (extra reference)</summary>

| | Question | Failure |
|---|---|---|
| Authentication | Who are you? | 401 Unauthorized |
| Authorisation | Are you allowed? | 403 Forbidden |

</details>
