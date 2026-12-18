# Structured Logging (SLF4J & MDC)

> **Level:** Intermediate · Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly.

## In one line

Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly.

## Real-life analogy

Plain-text logs are messy handwritten diary notes. Structured JSON logs are neat printed receipts with fixed columns so a computer can search millions of them in a second.

## Why it exists

- **Without it:** Without **Structured Logging (SLF4J & MDC)**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Filter** → **Service** (`bind MDC`): Filter attaches traceId to the current thread's MDC.
2. **Service** → **Logback** (`log event`): Service logs once without manually passing traceId everywhere.
3. **Logback** → **stdout** (`{"traceId":...}`): Logback outputs single-line JSON; filter calls MDC.clear() on exit.

## Small example

```java
private static final Logger log = LoggerFactory.getLogger(OrderService.class);

// In a servlet filter:
MDC.put("traceId", traceId);
try {
  log.info("Order created orderId={} total={}", order.id(), order.total());
} finally {
  MDC.clear(); // critical! threads are reused in servlet pools
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Real project use

When a customer says **'my UPI payment went through but my order failed'**, this lets on-call engineers trace the exact error in under a minute.

## Common mistakes

- Always call MDC.clear() in a finally block — Tomcat reuses worker threads, so forgetting clear() leaks one user's traceId onto another user's logs!
- Use parameterized `{}` placeholders, never string concatenation, and NEVER log passwords, JWTs or credit card numbers.
- Skipping the basics of **Structured Logging (SLF4J & MDC)** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>What is the relationship between SLF4J and Logback?</summary>
SLF4J is the logging facade (API) your code calls; Logback is the default implementation in Spring Boot that formats and writes the logs.
</details>

<details><summary>Explain Structured Logging (SLF4J & MDC) in simple words.</summary>
Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly. Think of it like this: Plain-text logs are messy handwritten diary notes.
</details>

<details><summary>When would you use Structured Logging (SLF4J & MDC) in a real backend project?</summary>
When a customer says 'my UPI payment went through but my order failed', this lets on-call engineers trace the exact error in under a minute. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly.
- Log to stdout as JSON (12-factor app) using logstash-logback-encoder.
- Put request-scoped metadata (traceId, requestId) in MDC and clear() in finally.
- Always call MDC.clear() in a finally block — Tomcat reuses worker threads, so forgetting clear() leaks one user's traceId onto another user's logs!
- Use parameterized `{}` placeholders, never string concatenation, and NEVER log passwords, JWTs or credit card numbers.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints
