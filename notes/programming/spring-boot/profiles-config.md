# Profiles & Configuration

> Spring Boot reads configuration from many **property sources** in a fixed order, so the same jar can run in dev, test and prod with different settings. **Profiles** switch groups of settings and beans.

## Where properties come from (later wins)
```text
1. Defaults in code / @PropertySource
2. application.yml (inside the jar)
3. application-{profile}.yml (inside the jar)
4. application.yml / application-{profile}.yml outside the jar (./config/)
5. OS environment variables          SPRING_DATASOURCE_URL
6. Java system properties            -Dserver.port=9090
7. Command-line arguments            --server.port=9090
```
Plus `spring.config.import` for config trees (Kubernetes secrets), Vault, AWS Parameter Store, Spring Cloud Config.

## application.yml with profiles
```yaml
spring:
  application.name: orders
  datasource.url: jdbc:postgresql://localhost:5432/orders
app:
  payment:
    base-url: https://sandbox.pay.example
    timeout: 3s
---
spring.config.activate.on-profile: prod
spring.datasource.url: ${DB_URL}
app.payment.base-url: https://api.pay.example
```
Activate: `SPRING_PROFILES_ACTIVE=prod` or `--spring.profiles.active=prod`.

## Type-safe properties
```java
@ConfigurationProperties(prefix = "app.payment")
@Validated
record PaymentProps(@NotNull URI baseUrl, Duration timeout) {}

@SpringBootApplication
@ConfigurationPropertiesScan
class App {}
```
Prefer `@ConfigurationProperties` over scattered `@Value("${...}")`: grouped, validated, IDE completion, relaxed binding (`APP_PAYMENT_BASEURL` → `app.payment.base-url`).

## Profile-specific beans
```java
@Bean @Profile("dev")   PaymentGateway fakeGateway()  { return new FakeGateway(); }
@Bean @Profile("!dev")  PaymentGateway realGateway(PaymentProps p) { return new HttpGateway(p); }
```

## Secrets
Never commit secrets. Inject via env vars, Kubernetes Secrets, Vault or AWS Secrets Manager; reference them with `${DB_PASSWORD}`.

## Real-world view
One artifact promoted through environments, with environment-specific values from env vars/ConfigMaps. `/actuator/env` (secured) shows which source supplied a value when debugging.

## Interview questions
<details><summary>How do you run the same jar with different DB URLs?</summary>Set an environment variable or command-line property, or activate a profile whose file overrides the URL; external sources override packaged ones.</details>
<details><summary>@Value vs @ConfigurationProperties?</summary>@Value injects single values; @ConfigurationProperties binds a whole prefix into a typed, validatable object and supports relaxed binding.</details>
<details><summary>What does @Profile do?</summary>Registers a bean or configuration only when the given profile expression is active.</details>

## Quick recap
- Many sources, fixed precedence: command line > env > files.
- Profiles group overrides and beans.
- Use typed @ConfigurationProperties; keep secrets outside.
