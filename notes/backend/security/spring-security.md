# Spring Security & JWT Setup

> **Level:** Intermediate · Spring Security guards every HTTP request with a SecurityFilterChain.

## In one line

Spring Security guards every HTTP request with a SecurityFilterChain.

## Real-life analogy

Think of it like an office ID badge. An intern's badge opens the lobby and cafeteria; only a senior admin's badge opens the server room.

## Why it exists

- **Without it:** Without **Spring Security & JWT Setup**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Security guards every HTTP request with a SecurityFilterChain.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **GET /orders/48213** → **JwtFilter** (`read Bearer header`): JwtFilter takes the token and checks the signature and expiry.
2. **JwtFilter** → **SecurityContext** (`setAuthentication`): Ravi and his role USER are stored for this request's thread.
3. **JwtFilter** → **Controller** (`chain.doFilter`): The authorization filter and @PreAuthorize("hasRole('USER')") allow it. The controller runs.

## Small example

```java
// Minimal example: Spring Security & JWT Setup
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

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

On **every production login, checkout, and admin endpoint**, this protects customer accounts, tokens, and money from attackers.

## Common mistakes

- Skipping the basics of **Spring Security & JWT Setup** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Spring Security & JWT Setup** locally.
- Copying a snippet from the internet without checking how **Spring Security & JWT Setup** behaves under real production load.

## Interview corner

<details><summary>How does Spring Security intercept requests before DispatcherServlet?</summary>
DelegatingFilterProxy delegates to FilterChainProxy, which runs the configured SecurityFilterChain (CORS, CSRF, auth filters, exception translation) before requests reach controllers.
</details>

<details><summary>Explain Spring Security & JWT Setup in simple words.</summary>
Spring Security guards every HTTP request with a SecurityFilterChain. Think of it like this: Think of it like an office ID badge.
</details>

<details><summary>When would you use Spring Security & JWT Setup in a real backend project?</summary>
On every production login, checkout, and admin endpoint, this protects customer accounts, tokens, and money from attackers. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Spring Security guards every HTTP request with a SecurityFilterChain.
- Use @EnableMethodSecurity for @PreAuthorize / @PostAuthorize.
- Store authenticated principal in SecurityContextHolder per request.
- Keep password encoder as BCryptPasswordEncoder bean.
- Only disable CSRF when your API uses pure stateless Bearer tokens: if you authenticate with cookies, keep CSRF protection enabled!
