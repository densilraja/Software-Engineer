# CORS

> **Level:** Beginner · Browsers enforce the Same-Origin Policy (same scheme + host + port).

## In one line

Browsers enforce the Same-Origin Policy (same scheme + host + port).

## Real-life analogy

CORS is a bank rule: a random website (`evil.com`) sitting open in another browser tab cannot silently read your `mybank.com` balance unless `mybank.com` explicitly allows it.

## Why it exists

- **Without it:** Without **CORS**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Browsers enforce the Same-Origin Policy (same scheme + host + port).

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Browser** → **api.foodapp.in** (`OPTIONS /dishes/9031`): The restaurant owner deletes a dish. The browser first asks the API if partner.foodapp.in may send DELETE with a token.
2. **api.foodapp.in** → **Browser** (`Allow-Origin: partner.foodapp.in`): The API allows that origin, the DELETE method and the Authorization header.
3. **Browser** → **api.foodapp.in** (`DELETE /dishes/9031`): Only now is the real request sent. A random site would be blocked by the browser.

## Small example

```java
@Bean
CorsConfigurationSource cors() {
  CorsConfiguration cfg = new CorsConfiguration();
  cfg.setAllowedOrigins(List.of("https://app.example.com"));
  cfg.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE"));
  cfg.setAllowCredentials(true);
  UrlBasedCorsConfigurationSource src = new UrlBasedCorsConfigurationSource();
  src.registerCorsConfiguration("/api/**", cfg);
  return src;
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Browsers forbid combining Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true, list explicit origins instead.
- Skipping the basics of **CORS** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **CORS** locally.

## Interview corner

<details><summary>Why does my API work in Postman but fail with a CORS error in React?</summary>
Postman does not enforce the browser Same-Origin Policy. Your backend must return the matching Access-Control-Allow-Origin header.
</details>

<details><summary>Explain CORS in simple words.</summary>
Browsers enforce the Same-Origin Policy (same scheme + host + port). Think of it like this: CORS is a bank rule: a random website (`evil.com`) sitting open in another browser tab cannot silently read your `mybank.com` balance unless…
</details>

<details><summary>When would you use CORS in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Browsers enforce the Same-Origin Policy (same scheme + host + port).
- Origin = protocol + domain + port.
- Preflight = OPTIONS request before non-simple cross-origin calls.
- Cache preflights with Access-Control-Max-Age.
- **Origin** = `scheme://host:port` (e.g. `https://app.com` ≠ `https://api.com`).
