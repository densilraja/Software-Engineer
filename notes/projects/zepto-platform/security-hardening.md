# Security Hardening

> Everything beyond login that keeps the Zepto clone safe: authorisation twice, safe headers, strict CSP, secrets from the environment, and careful logging.

## In one line

Defence in depth: URL rules, `@PreAuthorize` and service ownership checks; security headers on API and SPA; secrets only from env vars with startup validation; masked logs; checked uploads; scanned dependencies.

## Authorisation, three layers

```java
// 1. URL rules in SecurityConfig
auth.requestMatchers("/api/v1/admin/**").hasRole("ADMIN");
auth.anyRequest().authenticated();

// 2. Method rule on the controller
@PreAuthorize(Roles.STAFF)   // VENDOR or ADMIN

// 3. Ownership in the service
Order order = orderRepository.findByIdAndUserId(orderId, customerId)
    .orElseThrow(() -> ResourceNotFoundException.of("Order", orderId));   // 404, not 403
```

## Response headers from the backend

| Header | Value | Stops |
| --- | --- | --- |
| `Strict-Transport-Security` | 1 year, includeSubDomains (prod) | HTTPS downgrade |
| `X-Content-Type-Options` | nosniff | MIME sniffing |
| `X-Frame-Options` | DENY | clickjacking |
| `Referrer-Policy` | strict-origin-when-cross-origin | URL leaks |
| `Content-Security-Policy` | `default-src 'self'; frame-ancestors 'none'; object-src 'none'` | injected content |
| `Cache-Control` | no-store on API | cached personal data |

## CSP on the SPA (nginx)

```nginx
add_header Content-Security-Policy "default-src 'self';
  script-src 'self' https://checkout.razorpay.com;
  frame-src https://api.razorpay.com https://checkout.razorpay.com;
  connect-src 'self' https://api.razorpay.com https://lumberjack.razorpay.com;
  img-src 'self' data: https:; font-src 'self'; object-src 'none';
  base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=(self)" always;
```

Only our own scripts and Razorpay Checkout can run, which limits what an XSS bug can do. Fonts are self-hosted (`@fontsource`) so `font-src 'self'` holds.

## CORS

Not needed in production because nginx makes everything same-origin. For the Vite dev server it is limited to `CORS_ALLOWED_ORIGINS`, with credentials allowed and only the headers we use (`Authorization`, `Content-Type`, `Idempotency-Key`, `X-Request-Id`, `X-Payload-Encrypted`, `X-Key-Id`).

## Secrets

- Every secret from an environment variable; `.env` is git-ignored, `.env.example` has placeholders.
- Startup fails if `JWT_SECRET` is missing or under 256 bits, or if encryption is on without a 32 byte key.
- No default admin: the first admin comes from `ADMIN_BOOTSTRAP_EMAIL` and `ADMIN_BOOTSTRAP_PASSWORD`, only when no admin exists.
- Keys that were committed early in the project's history are listed in `SECURITY.md` to rotate.

## Logs that do not leak

- Never log passwords, tokens, OTPs or signatures. Request DTOs with passwords override `toString()`.
- `MaskingUtils.maskEmail("someone@example.com")` gives `s***@example.com` in logs; phone numbers keep only the last two digits.
- Errors never include stack traces (`server.error.include-stacktrace: never`).

## Other protections

| Threat | Protection |
| --- | --- |
| Brute force login | 5/min per IP + 5 failures lock for 15 min |
| Account enumeration | same message and timing for unknown emails; forgot-password always 200 |
| IDOR (guessing ids) | ownership check, 404 for others' data, ULID order numbers |
| Malicious upload | magic bytes, 5 MB, 8 per product, generated keys |
| SQL injection | JPA parameters and Criteria API, no string concatenation |
| Vulnerable libraries | Dependabot, OWASP Dependency-Check, CodeQL |
| Container escape | images run as non-root users |
| Actuator exposure | metrics on internal port 8081, details only for ADMIN |

## Interview corner

<details><summary>Why is CSRF disabled? Isn't that dangerous?</summary>

CSRF works by making the browser send a cookie automatically. Our API authenticates with an `Authorization` header, which a malicious site cannot make the browser add. The one cookie we have (refresh) is `SameSite=Strict`, so it is not sent on cross-site requests at all.
</details>

<details><summary>What is IDOR and how do you prevent it?</summary>

Insecure Direct Object Reference: changing `/orders/42` to `/orders/43` and seeing someone else's order. Every lookup includes the owner (`findByIdAndUserId`), and a miss is a 404 so the attacker cannot even confirm the id exists.
</details>

## Quick revision

- Three layers: URL rule, `@PreAuthorize`, service ownership (404).
- Headers: HSTS, nosniff, DENY frames, referrer policy, CSP (API and SPA).
- Secrets from env with startup checks; no default admin; masked logs.
- Lockout, enumeration-safe responses, upload checks, dependency scanning, non-root images.
