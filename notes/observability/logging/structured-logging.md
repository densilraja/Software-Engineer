# Structured Logging (SLF4J & MDC)

> Write JSON logs instead of messy free-text strings so Elasticsearch, Kibana and Loki can filter and aggregate fields instantly. Use MDC to attach traceId and userId to every log line automatically.

## Runnable example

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

## Common pitfalls (watch out)

- **Watch out:** Always call MDC.clear() in a finally block — Tomcat reuses worker threads, so forgetting clear() leaks one user's traceId onto another user's logs!
- **Watch out:** Use parameterized `{}` placeholders, never string concatenation, and NEVER log passwords, JWTs or credit card numbers.

## Related topics

- [Prometheus](#lesson=prometheus) — pull-based metrics scraping, PromQL and Alertmanager
- [Grafana](#lesson=grafana) — dashboards, variables, Loki logs, Tempo traces and alerting
- [Spring Boot Actuator](#lesson=spring-boot%2Factuator) — built-in health and metrics endpoints

## Interview questions

<details><summary>What is the relationship between SLF4J and Logback?</summary>
SLF4J is the logging facade (API) your code calls; Logback is the default implementation in Spring Boot that formats and writes the logs.
</details>

## Quick recap

- Log to stdout as JSON (12-factor app) using logstash-logback-encoder.
- Put request-scoped metadata (traceId, requestId) in MDC and clear() in finally.
