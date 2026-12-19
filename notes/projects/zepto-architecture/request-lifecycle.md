# Request Lifecycle: Filters to Database

> What happens, in order, from the moment a request hits the backend until the JSON goes back.

## In one line

Correlation id, payload decryption, rate limit, JWT, authorisation, validation, controller, transactional service, repository, mapper, then the response is encrypted and returned.

## The order of filters

| Order | Component | What it does |
| --- | --- | --- |
| 1 | `CorrelationIdFilter` | Reads or creates `X-Request-Id`, puts `traceId` in the MDC so every log line has it |
| 2 | `PayloadEncryptionFilter` (if enabled) | Decrypts the AES-GCM request envelope, encrypts the JSON response |
| 3 | `RateLimitFilter` | Matches method + path against rules, consumes a token for `rule:ip`, or answers 429 |
| 4 | `JwtAuthenticationFilter` | Parses `Authorization: Bearer`, sets `SecurityContext` and MDC `userId` |
| 5 | `AuthorizationFilter` | URL rules: public paths, `/admin/**` needs ADMIN, everything else authenticated |
| 6 | `DispatcherServlet` | Finds the controller, runs `@Valid`, resolves `@CurrentUser` |
| 7 | `@PreAuthorize` | Method-level role check |
| 8 | Service `@Transactional` | Business logic, ownership checks, locks |
| 9 | `GlobalExceptionHandler` | Any exception becomes an RFC 9457 problem with `errorCode` and `traceId` |

## The security chain

```java
http.csrf(AbstractHttpConfigurer::disable)
    .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
    .authorizeHttpRequests(auth -> {
      auth.requestMatchers(HttpMethod.OPTIONS, "/**").permitAll();
      auth.requestMatchers(PUBLIC_PATHS).permitAll();
      auth.requestMatchers(HttpMethod.GET, PUBLIC_GET_PATHS).permitAll();
      auth.requestMatchers("/actuator/**").hasRole("ADMIN");
      auth.requestMatchers("/api/v1/admin/**").hasRole("ADMIN");
      auth.anyRequest().authenticated();
    })
    .addFilterBefore(new JwtAuthenticationFilter(jwtService),
        UsernamePasswordAuthenticationFilter.class)
    .addFilterBefore(new RateLimitFilter(props, problems, mapper, store),
        JwtAuthenticationFilter.class);
```

CSRF is disabled because the API is stateless and uses a bearer header, not a session cookie. The only cookie (refresh) is `SameSite=Strict` and scoped to `/api/v1/auth`.

## The JWT filter

```java
String header = request.getHeader(HttpHeaders.AUTHORIZATION);
if (header != null && header.startsWith("Bearer ")) {
  try {
    AuthenticatedUser user = jwtService.parseAccessToken(header.substring(7).trim());
    var auth = UsernamePasswordAuthenticationToken.authenticated(user, null, user.authorities());
    SecurityContext context = SecurityContextHolder.createEmptyContext();
    context.setAuthentication(auth);
    SecurityContextHolder.setContext(context);
    MDC.put(MdcKeys.USER_ID, String.valueOf(user.id()));
  } catch (JwtException | IllegalArgumentException ex) {
    request.setAttribute(AUTH_ERROR_ATTRIBUTE, "Access token is invalid or expired");
  }
}
chain.doFilter(request, response);
```

No database call per request: the user id, role and email are inside the signed token.

## An error response

```json
{
  "type": "https://zepto.example.com/problems/insufficient-stock",
  "title": "Insufficient stock",
  "status": 422,
  "detail": "Only 2 unit(s) of Amul Milk 500ml available, 3 requested",
  "instance": "/api/v1/orders",
  "errorCode": "INSUFFICIENT_STOCK",
  "traceId": "8f2c1d..."
}
```

The same `traceId` is in the `X-Request-Id` header and in every log line of that request, so support can find the logs from a screenshot.

## Interview corner

<details><summary>Why is the rate limiter before the JWT filter?</summary>

It is cheaper. A flood of login attempts should be rejected before we spend CPU parsing tokens or BCrypt hashing passwords. Limits are keyed by IP, which is known before authentication.
</details>

<details><summary>How does `@CurrentUser` work?</summary>

It is a meta-annotation over `@AuthenticationPrincipal`. Spring's argument resolver takes the principal from the `SecurityContext` (our `AuthenticatedUser` record set by the JWT filter) and injects it into the controller method.
</details>

## Quick revision

- Order: correlation id, decrypt, rate limit, JWT, URL rules, validation, `@PreAuthorize`, service, exception handler.
- Stateless: no session, CSRF off, bearer header; the strict refresh cookie only on `/api/v1/auth`.
- JWT parsing needs no DB call; MDC carries `traceId` and `userId` into every log line.
