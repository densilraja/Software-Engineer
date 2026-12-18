# Security

> Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never leak secrets.

## Core building blocks

| Layer | What it solves | Key tech |
|---|---|---|
| Transport | Eavesdropping & tampering | HTTPS / TLS 1.3, HSTS |
| Identity (AuthN) | Who are you? | Sessions, JWT, OAuth2 / OIDC |
| Access (AuthZ) | What can you do? | RBAC, ABAC, `@PreAuthorize` |
| Browser isolation | Cross-origin attacks | CORS, CSRF tokens, `HttpOnly` + `SameSite` cookies, CSP |
| Application | Injection & flaws | Parameterized SQL, output encoding, input validation |
| Secrets | Credential leaks | Vault, AWS Secrets Manager, rotation |

## Runnable example

```bash
# Inspect TLS version & security headers on any endpoint
curl -sI https://example.com | grep -iE "strict-transport|content-security|x-frame|x-content"
```

## Common pitfalls (watch out)

- **Watch out:** Never roll your own cryptography, JWT parser, or password hashing algorithm — always rely on battle-tested libraries.
- **Watch out:** Client-side validation is for UX only; always enforce authentication, authorization and validation on the server.

## Interview questions

<details><summary>What is defense in depth?</summary>
Layering independent security controls (TLS, firewall, auth, input validation, least-privilege DB user, audit logging) so if one layer fails, the next still protects the system.
</details>

<details><summary>What is the principle of least privilege?</summary>
Grant every user, service and token only the minimum permissions strictly required to perform its task.
</details>

## Quick recap

- 401 Unauthorized = not authenticated; 403 Forbidden = authenticated but lacks permission.
- Hash passwords with BCrypt/Argon2 (never MD5/SHA-256).
- Use short-lived access tokens + rotated refresh tokens; keep secrets out of Git.
