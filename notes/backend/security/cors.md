# CORS (Cross-Origin Resource Sharing)

> Browsers enforce the Same-Origin Policy (same scheme + host + port). CORS headers let a backend explicitly allow JavaScript on another origin to read its responses.

## Simple vs Preflight

- **Origin** = `scheme://host:port` (e.g. `https://app.com` ≠ `https://api.com`).
- **Simple requests** (`GET`/`HEAD`/`POST` with standard headers) go straight through; the browser checks `Access-Control-Allow-Origin` on the response.
- **Preflight requests** (`PUT`, `DELETE`, `Authorization`, `application/json`) trigger an automatic `OPTIONS` check first.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Browsers forbid combining Access-Control-Allow-Origin: * with Access-Control-Allow-Credentials: true — list explicit origins instead.
- **Watch out:** CORS is enforced by browsers only, NOT by curl, Postman, or malicious servers.

## Interview questions

<details><summary>Why does my API work in Postman but fail with a CORS error in React?</summary>
Postman does not enforce the browser Same-Origin Policy. Your backend must return the matching Access-Control-Allow-Origin header.
</details>

## Quick recap

- Origin = protocol + domain + port.
- Preflight = OPTIONS request before non-simple cross-origin calls.
- Cache preflights with Access-Control-Max-Age.
