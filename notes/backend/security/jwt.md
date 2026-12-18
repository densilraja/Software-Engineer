# JWT (Structure, Signing & Refresh)

> **Level:** Intermediate · A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature.

## In one line

A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature.

## Real-life analogy

A JWT is a signed college ID card in a clear plastic sleeve. Anyone can *read* your name on it (it is not encrypted), but nobody can change 'Student' to 'Admin' without breaking the principal's stamp (signature).

## Why it exists

- **Without it:** Without **JWT (Structure, Signing & Refresh)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **API** (`expired JWT`): Access token passed its 15-minute exp claim.
2. **API** → **Client** (`401 expired`): API rejects the expired access token.
3. **Client** → **Auth Server** (`POST /refresh`): Client sends HttpOnly refresh token.
4. **Auth Server** → **Refresh Store** (`rotate token`): Old refresh token is revoked; a fresh pair is stored.
5. **Auth Server** → **Client** (`new JWT + RT`): Client retries the original API request smoothly.

## Small example

```bash
# Decode a JWT payload without verifying signature (never trust unverified claims!)
echo "eyJzdWIiOiI0MiIsInJvbGUiOiJVU0VSIn0" | base64 -d
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never put passwords, PII or secrets inside a JWT payload: Base64URL is encoding, not encryption.
- Signed ≠ encrypted; never store secrets in claims.
- Skipping the basics of **JWT (Structure, Signing & Refresh)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>Why use access tokens + refresh tokens?</summary>
Short-lived access tokens (5–15 min) limit blast radius if stolen. Long-lived refresh tokens (stored securely and rotated on each use) mint new access tokens without forcing re-login.
</details>

<details><summary>Explain JWT (Structure, Signing & Refresh) in simple words.</summary>
A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature. Think of it like this: A JWT is a signed college ID card in a clear plastic sleeve.
</details>

<details><summary>When would you use JWT (Structure, Signing & Refresh) in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature.
- JWT = Base64URL(header).Base64URL(payload).signature.
- Signed ≠ encrypted; never store secrets in claims.
- Rotate refresh tokens and detect reuse (revoke the whole token family).
- **Header:** `{ "alg": "RS256", "typ": "JWT", "kid": "k1" }`
