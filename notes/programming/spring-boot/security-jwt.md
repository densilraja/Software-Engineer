# Spring Security & JWT

> Spring Security is a chain of **servlet filters** that authenticate the caller and then authorise each request. For APIs, a common setup is **stateless JWT**: the client sends `Authorization: Bearer <token>` and each request is verified on its own.

## The filter chain
```text
request → SecurityFilterChain
   CorsFilter → CsrfFilter → BearerTokenAuthenticationFilter / UsernamePasswordAuthenticationFilter
   → ExceptionTranslationFilter → AuthorizationFilter → your controller
```
Authenticated identity is stored in the **SecurityContextHolder** (thread-local) for the request.

## Configuration (resource server with JWT)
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

## JWT anatomy
```text
header.payload.signature
{"alg":"RS256","kid":"k1"} . {"sub":"u42","roles":["USER"],"exp":1766000000} . <signature>
```
- Signed, **not encrypted**: never put secrets inside.
- Verified with the issuer's public key (JWKS). Check `exp`, `iss`, `aud`.
- Short-lived access token (5–15 min) + refresh token to get new ones.

## Authentication vs authorisation
| | Question | Failure |
|---|---|---|
| Authentication | Who are you? | 401 Unauthorized |
| Authorisation | Are you allowed? | 403 Forbidden |

## Passwords (if you store them)
Use `BCryptPasswordEncoder` / Argon2 via `DelegatingPasswordEncoder`; never store plain or MD5 hashes.

## Real-world view
An identity provider (Keycloak, Cognito, Auth0) issues tokens; each microservice is a resource server validating JWTs locally; the gateway may also validate. Roles/scopes come from claims; sensitive operations also check ownership in code.

## Complete working example: stateless JWT resource server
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
```bash
TOKEN=$(curl -s -X POST localhost:8080/api/auth/login -H 'Content-Type: application/json' \
        -d '{"username":"asha","password":"secret"}' | jq -r .access_token)
curl -H "Authorization: Bearer $TOKEN" localhost:8080/api/orders
```

## Interview questions
<details><summary>Why disable CSRF for a JWT API?</summary>CSRF exploits cookies sent automatically by browsers. A bearer token in a header isn't sent automatically, so CSRF doesn't apply; keep it enabled for cookie-based sessions.</details>
<details><summary>How do you revoke a JWT?</summary>Keep access tokens short-lived, revoke refresh tokens, or maintain a deny-list of token ids (jti) checked on each request.</details>
<details><summary>401 vs 403?</summary>401: not authenticated (missing/invalid credentials). 403: authenticated but lacking permission.</details>

## Quick recap
- Security = filter chain + SecurityContext.
- Stateless JWT: verify signature and claims on every request.
- 401 for who, 403 for what; hash passwords with BCrypt/Argon2.
