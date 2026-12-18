# JWT (Structure, Signing & Refresh)

> A JSON Web Token has three Base64URL-encoded parts: Header.Payload.Signature. It is signed (tamper-proof), NOT encrypted — anyone can decode the payload.

## Anatomy

```text
HEADER.PAYLOAD.SIGNATURE
```
- **Header:** `{ "alg": "RS256", "typ": "JWT", "kid": "k1" }`
- **Payload (claims):** `sub` (user id), `iss`, `aud`, `exp`, `iat`, `jti`, `roles`
- **Signature:** `RSASHA256(base64url(header) + "." + base64url(payload), privateKey)`

**HS256** (shared secret) vs **RS256/ES256** (asymmetric: auth server signs with private key, microservices verify with public JWKS).

## Runnable example

```bash
# Decode a JWT payload without verifying signature (never trust unverified claims!)
echo "eyJzdWIiOiI0MiIsInJvbGUiOiJVU0VSIn0" | base64 -d
```

## Common pitfalls (watch out)

- **Watch out:** Never put passwords, PII or secrets inside a JWT payload — Base64URL is encoding, not encryption.
- **Watch out:** Always pin the expected algorithm (reject alg: "none") and verify exp, iss, and aud on every request.

## Interview questions

<details><summary>Why use access tokens + refresh tokens?</summary>
Short-lived access tokens (5–15 min) limit blast radius if stolen. Long-lived refresh tokens (stored securely and rotated on each use) mint new access tokens without forcing re-login.
</details>

## Quick recap

- JWT = Base64URL(header).Base64URL(payload).signature.
- Signed ≠ encrypted; never store secrets in claims.
- Rotate refresh tokens and detect reuse (revoke the whole token family).
