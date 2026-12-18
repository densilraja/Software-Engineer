# Spring Security & JWT Setup

> Spring Security guards every HTTP request with a SecurityFilterChain. For stateless REST APIs, disable sessions, plug in a JWT filter, hash passwords with BCrypt, and use @PreAuthorize.

## Core pieces

1. **`SecurityFilterChain` bean:** declares public routes, CSRF, session policy (`STATELESS`), and custom filters.
2. **`UserDetailsService`:** loads user record + hashed password + authorities from your DB.
3. **`PasswordEncoder`:** always `BCryptPasswordEncoder` (or `Argon2PasswordEncoder`).
4. **`OncePerRequestFilter`:** reads `Authorization: Bearer`, validates JWT, populates `SecurityContextHolder`.

## Runnable example

```java
@Bean
SecurityFilterChain security(HttpSecurity http, JwtFilter jwt) throws Exception {
  return http
    .csrf(AbstractHttpConfigurer::disable)
    .sessionManagement(s -> s.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
    .authorizeHttpRequests(a -> a
      .requestMatchers("/auth/**", "/actuator/health").permitAll()
      .anyRequest().authenticated())
    .addFilterBefore(jwt, UsernamePasswordAuthenticationFilter.class)
    .build();
}
```

## Common pitfalls (watch out)

- **Watch out:** Only disable CSRF when your API uses pure stateless Bearer tokens — if you authenticate with cookies, keep CSRF protection enabled!
- **Watch out:** Order matters in requestMatchers: put specific permitAll() rules BEFORE anyRequest().authenticated().

## Interview questions

<details><summary>How does Spring Security intercept requests before DispatcherServlet?</summary>
DelegatingFilterProxy delegates to FilterChainProxy, which runs the configured SecurityFilterChain (CORS, CSRF, auth filters, exception translation) before requests reach controllers.
</details>

## Quick recap

- Use @EnableMethodSecurity for @PreAuthorize / @PostAuthorize.
- Store authenticated principal in SecurityContextHolder per request.
- Keep password encoder as BCryptPasswordEncoder bean.
