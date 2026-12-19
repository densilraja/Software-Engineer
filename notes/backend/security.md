# Security

> **Level:** Beginner · Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never…

## In one line

Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never…

## Real-life analogy

Application security is like locking your house: a main gate guard (WAF), a locked door (AuthN), room keys (AuthZ), and a safe inside for jewellery (encryption).

## Why it exists

- **Without it:** Without **Security**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never…

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Ravi's app** → **TLS / WAF** (`HTTPS + Bearer token`): TLS encrypts the request on public Wi-Fi. The WAF blocks known attack patterns.
2. **TLS / WAF** → **Auth Filter** (`verify JWT`): Spring Security checks the signature, expiry and roles.
3. **Auth Filter** → **order-service** (`USER, owns order #48213`): Only an authorised request reaches the controller, and the service checks Ravi owns this order.
4. **order-service** → **Database** (`prepared statement`): The query uses bound parameters, so input can never become SQL. The DB user can only read and write orders.

## Small example

```bash
# Inspect TLS version & security headers on any endpoint
curl -sI https://example.com | grep -iE "strict-transport|content-security|x-frame|x-content"
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never roll your own cryptography, JWT parser, or password hashing algorithm: always rely on battle-tested libraries.
- Hash passwords with BCrypt/Argon2 (never MD5/SHA-256).
- Skipping the basics of **Security** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is defense in depth?</summary>
Layering independent security controls (TLS, firewall, auth, input validation, least-privilege DB user, audit logging) so if one layer fails, the next still protects the system.
</details>

<details><summary>What is the principle of least privilege?</summary>
Grant every user, service and token only the minimum permissions strictly required to perform its task.
</details>

<details><summary>Explain Security in simple words.</summary>
Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never… Think of it like this: Application security is like locking your house: a main gate guard (WAF), a locked door (AuthN), room keys (AuthZ), and a safe inside for jewellery…
</details>

## Quick revision

- **What it is:** Security is defense in depth: prove who the caller is (AuthN), check what they can do (AuthZ), encrypt data in transit and at rest, prevent OWASP vulnerabilities, and never…
- 401 Unauthorized = not authenticated; 403 Forbidden = authenticated but lacks permission.
- Hash passwords with BCrypt/Argon2 (never MD5/SHA-256).
- Use short-lived access tokens + rotated refresh tokens; keep secrets out of Git.
- Never roll your own cryptography, JWT parser, or password hashing algorithm: always rely on battle-tested libraries.

<details><summary>Quick comparison table (extra reference)</summary>

| Layer | What it solves | Key tech |
|---|---|---|
| Transport | Eavesdropping & tampering | HTTPS / TLS 1.3, HSTS |
| Identity (AuthN) | Who are you? | Sessions, JWT, OAuth2 / OIDC |
| Access (AuthZ) | What can you do? | RBAC, ABAC, `@PreAuthorize` |
| Browser isolation | Cross-origin attacks | CORS, CSRF tokens, `HttpOnly` + `SameSite` cookies, CSP |
| Application | Injection & flaws | Parameterized SQL, output encoding, input validation |
| Secrets | Credential leaks | Vault, AWS Secrets Manager, rotation |

</details>
