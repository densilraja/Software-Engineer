# OWASP Top 10 & Fixes

> **Level:** Advanced · Know the most critical web vulnerabilities, how an attacker exploits them and the exact code fix.

## In one line

Know the most critical web vulnerabilities: how an attacker exploits them and the exact code fix.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **OWASP Top 10 & Fixes**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Know the most critical web vulnerabilities, how an attacker exploits them and the exact code fix.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**String concatenation (bad)**

1. **Attacker** → **search API** (`name = x' OR '1'='1`): The attacker types SQL into the search box.
2. **search API** → **Database** (`WHERE name = 'x' OR '1'='1'`): The input becomes part of the SQL, so the query returns every row, including private ones.

**PreparedStatement (safe)**

3. **Attacker** → **search API** (`same input`): The same attack.
4. **search API** → **Database** (`bind ? = literal text`): The input is only ever data. The DB looks for a dish literally named that and finds none.

## Small example

```java
// VULNERABLE: string concatenation
// "SELECT * FROM users WHERE email = '" + email + "'"

// SAFE: parameterized query
PreparedStatement ps = conn.prepareStatement("SELECT * FROM users WHERE email = ?");
ps.setString(1, email);
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Never rely on blacklisting characters (like stripping quotes) to stop SQLi or XSS: always use parameterized queries and context-aware output encoding.
- Skipping the basics of **OWASP Top 10 & Fixes** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **OWASP Top 10 & Fixes** locally.

## Interview corner

<details><summary>What is the difference between XSS and CSRF?</summary>
XSS exploits the user's trust in a site by injecting malicious JS into it. CSRF exploits a site's trust in the user's browser by tricking the browser into sending an authenticated cookie to that site.
</details>

<details><summary>Explain OWASP Top 10 & Fixes in simple words.</summary>
Know the most critical web vulnerabilities: how an attacker exploits them and the exact code fix. Think of it like this: Think of it like an office ID badge.
</details>

<details><summary>When would you use OWASP Top 10 & Fixes in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Know the most critical web vulnerabilities, how an attacker exploits them and the exact code fix.
- SQLi → PreparedStatement. XSS → escape + CSP. CSRF → SameSite + CSRF token.
- Always authorize ownership on every resource ID (stop IDOR/BOLA).
- Never rely on blacklisting characters (like stripping quotes) to stop SQLi or XSS: always use parameterized queries and context-aware output encoding.
- **Watch out:** Never rely on blacklisting characters (like stripping quotes) to stop SQLi or XSS: always use parameterized…

<details><summary>Quick comparison table (extra reference)</summary>

| Risk | Example attack | Concrete fix |
|---|---|---|
| **Broken Access Control** | Change `/orders/1` → `/orders/2` | Enforce server-side ownership & deny by default |
| **SQL Injection** | `' OR '1'='1` in string concat | Parameterized queries / `PreparedStatement` / JPA bindings |
| **XSS** | `<script>fetch(evil)</script>` | Auto-escaping templates, `Content-Security-Policy`, `HttpOnly` cookies |
| **CSRF** | Hidden form submits POST with victim's cookie | `SameSite=Lax/Strict` + anti-CSRF synchronizer token |
| **Cryptographic Failures** | Plaintext passwords / HTTP | TLS 1.3, BCrypt/Argon2, AES-256-GCM |
| **SSRF** | User supplies `http://169.254.169.254` | Allowlist domains, block private/metadata IP ranges |
| **Vulnerable Components** | Unpatched Log4j | Dependabot / Trivy / OWASP Dependency-Check in CI |

</details>
