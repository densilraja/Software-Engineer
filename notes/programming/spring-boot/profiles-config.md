# Profiles & Configuration

> **Level:** Beginner · Spring Boot reads configuration from many property sources in a fixed order, so the same jar can run in dev, test and prod with different settings.

## In one line

Spring Boot reads configuration from many property sources in a fixed order, so the same jar can run in dev, test and prod with different settings.

## Real-life analogy

Think of it like a printed birthday card template with blank lines for Name and Age: you reuse the same card and only swap the values per person.

## Why it exists

- **Without it:** Without **Profiles & Configuration**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Spring Boot reads configuration from many property sources in a fixed order, so the same jar can run in dev, test and prod with different settings.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Prod startup**

1. **application.yml** → **Environment** (`base-url = sandbox`): Packaged defaults are loaded first.
2. **prod profile doc** → **Environment** (`base-url = api.pay.example`): SPRING_PROFILES_ACTIVE=prod activates the prod document, which overrides the default.
3. **Env variable** → **Environment** (`timeout = 5s`): Relaxed binding maps APP_PAYMENT_TIMEOUT to app.payment.timeout; env beats files.
4. **Command line** → **Environment** (`server.port = 9090`): Command-line args have the highest precedence.
5. **Environment** → **PaymentProps** (`bind + @Validated`): Values bind into a typed record; a missing base-url fails startup early.
6. **PaymentProps** → **PaymentGateway** (`HttpGateway(props)`): Only the !dev bean is created in prod.

**Dev profile**

7. **Environment** (`profiles.active=dev`): A developer runs locally.
8. **application.yml** → **Environment** (`sandbox URL stays`): No prod overrides apply.
9. **PaymentGateway** (`FakeGateway (@Profile dev)`): The fake gateway is registered instead; no real payments.

## Small example

```java
// Minimal example: Profiles & Configuration
@ConfigurationProperties(prefix = "app.payment")
@Validated
record PaymentProps(@NotNull URI baseUrl, Duration timeout) {}

@SpringBootApplication
@ConfigurationPropertiesScan
class App {}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Where properties come from (later wins)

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

### application.yml with profiles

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

### Profile-specific beans

```java
@Bean @Profile("dev")   PaymentGateway fakeGateway()  { return new FakeGateway(); }
@Bean @Profile("!dev")  PaymentGateway realGateway(PaymentProps p) { return new HttpGateway(p); }
```

## Real project use

In a **Flipkart-like e-commerce backend**, this runs inside the product, cart, or checkout microservice serving thousands of shoppers.

## Common mistakes

- Skipping the basics of **Profiles & Configuration** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Profiles & Configuration** locally.
- Copying a snippet from the internet without checking how **Profiles & Configuration** behaves under real production load.

## Interview corner

<details><summary>How do you run the same jar with different DB URLs?</summary>
Set an environment variable or command-line property, or activate a profile whose file overrides the URL; external sources override packaged ones.
</details>

<details><summary>@Value vs @ConfigurationProperties?</summary>
@Value injects single values; @ConfigurationProperties binds a whole prefix into a typed, validatable object and supports relaxed binding.
</details>

<details><summary>What does @Profile do?</summary>
Registers a bean or configuration only when the given profile expression is active.
</details>

## Quick revision

- **What it is:** Spring Boot reads configuration from many property sources in a fixed order, so the same jar can run in dev, test and prod with different settings.
- Many sources, fixed precedence: command line > env > files.
- Profiles group overrides and beans.
- Use typed @ConfigurationProperties; keep secrets outside.
- **Watch out:** Skipping the basics of Profiles & Configuration and jumping straight into advanced tuning before measuring.
