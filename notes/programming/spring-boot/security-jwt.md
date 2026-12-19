# Spring Security & JWT

> **Level:** Intermediate · Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## In one line

Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Spring Security & JWT**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Allowed**

1. **Client app** → **Auth server** (`login (OIDC)`): The user signs in at the identity provider.
2. **Auth server** → **Client app** (`access JWT (15 min) + refresh`): The token is signed with the IdP's private key.
3. **Client app** → **Security filter chain** (`GET /api/orders · Bearer eyJ…`): Every request carries the token; no server session.
4. **Security filter chain** → **JWKS** (`verify signature (kid k1)`): The public key is fetched once and cached.
5. **Security filter chain** (`exp, iss, aud ok`): Claims are validated.
6. **Security filter chain** → **SecurityContext** (`set Authentication`): Roles from the token become GrantedAuthorities.
7. **AuthorizationFilter** → **Controller** (`authenticated ✓`): The request reaches the controller.

**Rejected**

8. **Client app** → **Security filter chain** (`token expired`): The token is 20 minutes old.
9. **Security filter chain** → **Client app** (`401 + WWW-Authenticate`): Authentication failed; the client should refresh the token.
10. **Client app** → **Security filter chain** (`DELETE /api/orders/9 (USER)`): Valid token, but only ROLE_USER.
11. **Security filter chain** → **AuthorizationFilter** (`authenticated`): Identity is fine.
12. **AuthorizationFilter** → **Client app** (`403 Forbidden`): The rule requires ADMIN for DELETE.

## Small example

```bash
# Minimal example: Spring Security & JWT
TOKEN=$(curl -s -X POST localhost:8080/api/auth/login -H 'Content-Type: application/json' \
        -d '{"username":"asha","password":"secret"}' | jq -r .access_token)
curl -H "Authorization: Bearer $TOKEN" localhost:8080/api/orders
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Hands-on: more code and commands

### The filter chain

```text
request → SecurityFilterChain
   CorsFilter → CsrfFilter → BearerTokenAuthenticationFilter / UsernamePasswordAuthenticationFilter
   → ExceptionTranslationFilter → AuthorizationFilter → your controller
```
Authenticated identity is stored in the **SecurityContextHolder** (thread-local) for the request.

### Configuration (resource server with JWT)

```java
@Configuration @EnableMethodSecurity
class SecurityConfig {
  @Bean
  SecurityFilterChain api(HttpSecurity http) throws Exception {
    return http
      .csrf(c -> c.disable())                                  // stateless API with bearer tokens
      .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
      .authorizeHttpRequests(a -> a
          .requestMatchers("/actuator/health", "/auth/**").permitAll()
          .requestMatchers(HttpMethod.DELETE, "/api/**").hasRole("ADMIN")
          .anyRequest().authenticated())
      .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))
      .build();
  }
}
```
```yaml
spring.security.oauth2.resourceserver.jwt.issuer-uri: https://auth.acme.com/realms/shop
```
Method level: `@PreAuthorize("hasRole('ADMIN') or #userId == authentication.name")`.

### JWT anatomy

```text
header.payload.signature
{"alg":"RS256","kid":"k1"} . {"sub":"u42","roles":["USER"],"exp":1766000000} . <signature>
```
- Signed, **not encrypted**: never put secrets inside.
- Verified with the issuer's public key (JWKS). Check `exp`, `iss`, `aud`.
- Short-lived access token (5–15 min) + refresh token to get new ones.

### Complete working example: stateless JWT resource server

```java
@Configuration
@EnableMethodSecurity
public class SecurityConfig {

    @Bean
    SecurityFilterChain api(HttpSecurity http) throws Exception {
        return http
            .csrf(csrf -> csrf.disable())                                   // stateless API
            .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/actuator/health", "/api/auth/login").permitAll()
                .requestMatchers(HttpMethod.GET, "/api/products/**").permitAll()
                .requestMatchers("/api/admin/**").hasRole("ADMIN")
                .anyRequest().authenticated())
            .oauth2ResourceServer(o -> o.jwt(Customizer.withDefaults()))    // validates Bearer tokens
            .build();
    }

    @Bean PasswordEncoder passwordEncoder() { return new BCryptPasswordEncoder(); }
}

// Issue tokens (simple login endpoint using spring-security-oauth2-jose)
@RestController
@RequiredArgsConstructor
class AuthController {
    private final JwtEncoder encoder;
    private final AuthenticationManager authManager;

    @PostMapping("/api/auth/login")
    Map<String, String> login(@RequestBody LoginRequest req) {
        Authentication auth = authManager.authenticate(
            new UsernamePasswordAuthenticationToken(req.username(), req.password()));
        Instant now = Instant.now();
        JwtClaimsSet claims = JwtClaimsSet.builder()
            .issuer("orders-api").subject(auth.getName()).issuedAt(now).expiresAt(now.plus(15, ChronoUnit.MINUTES))
            .claim("scope", auth.getAuthorities().stream().map(GrantedAuthority::getAuthority).collect(Collectors.joining(" ")))
            .build();
        return Map.of("access_token", encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue());
    }
}

// Method-level rules
@Service
class OrderService {
    @PreAuthorize("hasRole('ADMIN') or #customerId == authentication.name")
    public List<Order> ordersOf(String customerId) { return List.of(); }
}
```
```yaml
spring.security.oauth2.resourceserver.jwt.issuer-uri: https://auth.example.com/realms/shop   # with Keycloak/Cognito
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Signed, **not encrypted**: never put secrets inside.
- Skipping the basics of **Spring Security & JWT** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Security & JWT** locally.

## Interview corner

<details><summary>Why disable CSRF for a JWT API?</summary>
CSRF exploits cookies sent automatically by browsers. A bearer token in a header isn't sent automatically, so CSRF doesn't apply; keep it enabled for cookie-based sessions.
</details>

<details><summary>How do you revoke a JWT?</summary>
Keep access tokens short-lived, revoke refresh tokens, or maintain a deny-list of token ids (jti) checked on each request.
</details>

<details><summary>401 vs 403?</summary>
401: not authenticated (missing/invalid credentials). 403: authenticated but lacking permission.
</details>

## Quick revision

- **What it is:** Spring Security is a chain of servlet filters that authenticate the caller and then authorise each request.
- Security = filter chain + SecurityContext.
- Stateless JWT: verify signature and claims on every request.
- 401 for who, 403 for what; hash passwords with BCrypt/Argon2.
- Signed, **not encrypted**: never put secrets inside.

<details><summary>Quick comparison table (extra reference)</summary>

| | Question | Failure |
|---|---|---|
| Authentication | Who are you? | 401 Unauthorized |
| Authorisation | Are you allowed? | 403 Forbidden |

</details>
