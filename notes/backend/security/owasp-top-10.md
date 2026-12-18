# OWASP Top 10 & Fixes

> Know the most critical web vulnerabilities — how an attacker exploits them and the exact code fix.

## Top vulnerabilities & defenses

| Risk | Example attack | Concrete fix |
|---|---|---|
| **Broken Access Control** | Change `/orders/1` → `/orders/2` | Enforce server-side ownership & deny by default |
| **SQL Injection** | `' OR '1'='1` in string concat | Parameterized queries / `PreparedStatement` / JPA bindings |
| **XSS** | `<script>fetch(evil)</script>` | Auto-escaping templates, `Content-Security-Policy`, `HttpOnly` cookies |
| **CSRF** | Hidden form submits POST with victim's cookie | `SameSite=Lax/Strict` + anti-CSRF synchronizer token |
| **Cryptographic Failures** | Plaintext passwords / HTTP | TLS 1.3, BCrypt/Argon2, AES-256-GCM |
| **SSRF** | User supplies `http://169.254.169.254` | Allowlist domains, block private/metadata IP ranges |
| **Vulnerable Components** | Unpatched Log4j | Dependabot / Trivy / OWASP Dependency-Check in CI |

## Runnable example

```java
// VULNERABLE: string concatenation
// "SELECT * FROM users WHERE email = '" + email + "'"

// SAFE: parameterized query
PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE email = ?");
ps.setString(1, email);
```

## Common pitfalls (watch out)

- **Watch out:** Never rely on blacklisting characters (like stripping quotes) to stop SQLi or XSS — always use parameterized queries and context-aware output encoding.

## Interview questions

<details><summary>What is the difference between XSS and CSRF?</summary>
XSS exploits the user's trust in a site by injecting malicious JS into it. CSRF exploits a site's trust in the user's browser by tricking the browser into sending an authenticated cookie to that site.
</details>

## Quick recap

- SQLi → PreparedStatement. XSS → escape + CSP. CSRF → SameSite + CSRF token.
- Always authorize ownership on every resource ID (stop IDOR/BOLA).
