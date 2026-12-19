# Tech Stack and Why Each Piece

> Every major dependency in the Zepto clone, what it does in this project, and what you would say if an interviewer asks "why that?".

## In one line

Boring, proven choices: Spring Boot for the app, MySQL for money and stock, Redis for speed, Razorpay for payments, Docker for running it all the same way everywhere.

## Backend

| Piece | Used for | Why this and not something else |
| --- | --- | --- |
| Java 21 | Records for DTOs, pattern matching `switch`, text blocks for the Lua script | LTS release, records remove DTO boilerplate |
| Spring Boot 3.5 | Web, DI, config binding, actuator | Industry default for Java backends |
| Spring Security 6 | Stateless JWT filter chain, `@PreAuthorize` | Battle tested, method level rules |
| Spring Data JPA + Hibernate | Repositories, `@Lock(PESSIMISTIC_WRITE)`, specifications for search | Less SQL to write, still lets us lock rows |
| Flyway | Versioned SQL migrations V1 to V7 | Schema in git, repeatable on every environment |
| MySQL 8.4 | Orders, payments, stock | ACID transactions and row locks for money and stock |
| Redis 7.4 | Cache for products and categories, shared rate-limit counters | In-memory speed, TTLs, atomic Lua scripts |
| Bucket4j | Token bucket rate limiting when Redis is off or down | No infrastructure needed, used as fallback |
| MapStruct | Entity to DTO mapping | Compile-time generated, no reflection |
| JJWT | Sign and parse HS256 access tokens | Small, well maintained |
| Razorpay Java SDK | Create orders, refunds | Indian payment gateway with test mode |
| ULID creator | Sortable public order numbers | Unique without a central counter |
| Micrometer + Prometheus | Business and HTTP metrics | Standard for Spring Boot metrics |
| springdoc-openapi | Swagger UI at `/swagger-ui.html` (admin only in prod) | Live API docs from annotations |

## Infrastructure

| Piece | Used for |
| --- | --- |
| Docker multi-stage images | Backend (JDK build, JRE runtime, non-root) and frontend (Node build, nginx runtime) |
| Docker Compose | MySQL, Redis, Mailpit, backend, frontend, optional Prometheus and Grafana |
| nginx (unprivileged) | Serves the SPA, proxies `/api` and `/uploads`, adds CSP and security headers |
| Mailpit | Catches emails locally so you can see OTPs and order mails at `:8025` |
| GitHub Actions | CI for backend and frontend, CodeQL, Dependabot, release images to GHCR |

## Testing and code quality

| Tool | Gate |
| --- | --- |
| JUnit 5 + Mockito | Unit tests for services and filters |
| Testcontainers (MySQL) | 11 integration tests on a real database, including a 12-buyers-5-units race |
| JaCoCo | 80% line and 70% branch overall, 90% on services, security and payment |
| Spotless, Checkstyle, PMD, SpotBugs | Formatting and static analysis fail the build |
| OWASP Dependency-Check, CodeQL | Known vulnerable libraries and code scanning |

## Key `pom.xml` lines

```xml
<parent>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-parent</artifactId>
  <version>3.5.x</version>
</parent>
<properties>
  <java.version>21</java.version>
  <bucket4j.version>8.23.0</bucket4j.version>
</properties>
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>
<dependency>
  <groupId>com.bucket4j</groupId>
  <artifactId>bucket4j_jdk17-core</artifactId>
  <version>${bucket4j.version}</version>
</dependency>
```

## Configuration style

Every secret comes from an environment variable and the app refuses to start without it:

```yaml
spring:
  datasource:
    url: ${DB_URL}
    username: ${DB_USERNAME}
    password: ${DB_PASSWORD}
    hikari:
      maximum-pool-size: ${DB_POOL_SIZE:10}
      connection-timeout: 5000
      leak-detection-threshold: 60000
  jpa:
    open-in-view: false
    hibernate:
      ddl-auto: validate
app:
  jwt:
    secret: ${JWT_SECRET}
    access-token-ttl: ${JWT_ACCESS_TTL:PT15M}
    refresh-token-ttl: ${JWT_REFRESH_TTL:P7D}
```

Settings are bound to typed `@ConfigurationProperties` records (`JwtProperties`, `RateLimitProperties`, `CacheProperties`, `RazorpayProperties`) with `@Validated`, so a bad value fails at startup instead of at 2 AM.

## Interview corner

<details><summary>Why MySQL and not MongoDB?</summary>

Orders, payments and stock need multi-row ACID transactions and row-level locks. Placing an order updates inventory, coupons, orders and idempotency records together; if any step fails all of it rolls back. MySQL InnoDB gives that out of the box.
</details>

<details><summary>Why `open-in-view: false`?</summary>

With open-in-view on, the Hibernate session stays open during JSON rendering, so lazy fields load silently from the controller and hold a DB connection longer. Turning it off forces all loading inside the service transaction and makes N+1 problems visible.
</details>

<details><summary>Why `ddl-auto: validate`?</summary>

Only Flyway changes the schema. Hibernate just checks that entities match the tables, and the app refuses to start if they drift. `update` in production can silently create wrong columns and never drops anything.
</details>

## Quick revision

- Spring Boot 3.5 + Java 21, MySQL 8.4 + Flyway, Redis 7.4, Razorpay, MapStruct, JJWT, Bucket4j.
- Secrets only from env vars, typed and validated config records.
- `open-in-view: false`, `ddl-auto: validate`, Hikari pool 10 (20 in prod).
- Quality gates: JaCoCo thresholds plus Spotless, Checkstyle, PMD, SpotBugs, CodeQL.
