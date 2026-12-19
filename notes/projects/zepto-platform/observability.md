# Logging, Metrics and Grafana

> How you find out what the Zepto clone is doing in production: structured logs you can search by trace id, and metrics you can graph and alert on.

## In one line

`CorrelationIdFilter` puts a `traceId` in the MDC for every request, logs go out as ECS JSON in prod, Micrometer exposes HTTP, JVM, Hikari and business counters at `/actuator/prometheus` on port 8081, and Grafana ships with a provisioned dashboard.

## Logs

- Dev: readable text. Prod: `logging.structured.format.console: ecs` (Elastic Common Schema JSON), ready for ELK, Loki or CloudWatch.
- Every line carries `traceId` and, once authenticated, `userId`.
- The same `traceId` is in the `X-Request-Id` response header and every error body.
- Async threads copy the MDC, so email logs keep the request's trace id.

```json
{"@timestamp":"2026-12-19T06:41:02.311Z","log.level":"INFO",
 "message":"Order ZPT-20261219-01JF... placed by user 17 for 449.00",
 "traceId":"8f2c1d0a9b7e4c11","userId":"17","log.logger":"com.zepto.order.service.impl.OrderServiceImpl"}
```

## Business metrics

| Metric | Meaning |
| --- | --- |
| `zepto.orders.placed`, `zepto.orders.cancelled` | order counters |
| `zepto.payments.succeeded`, `zepto.payments.failed` | payment outcomes |
| `zepto.inventory.reservation.failures` | out-of-stock attempts (demand signal) |
| `zepto.notifications.email.failures` | emails that failed after retries |
| `zepto.outbox.processed`, `zepto.outbox.dead_letter` | outbox health |
| `http.server.requests` (histogram) | rate, latency percentiles, status per endpoint |
| `hikaricp.connections.active` | DB pool pressure |

```java
meterRegistry.counter("zepto.orders.placed").increment();
```

## Prometheus and Grafana

```yaml
# ops/prometheus.yml
scrape_configs:
  - job_name: zepto-backend
    metrics_path: /actuator/prometheus
    static_configs:
      - targets: ['backend:8081']
```

```bash
docker compose --profile monitoring up -d
# Prometheus http://localhost:9090   Grafana http://localhost:3001
```

The provisioned dashboard "Zepto Enterprise Platform Overview" has panels for HTTP request rate, p95 latency, payments succeeded and failed, outbox processed, outbox dead-letter and email failures, and Hikari active connections.

## Useful PromQL

```promql
sum(rate(http_server_requests_seconds_count[5m])) by (uri)
histogram_quantile(0.95, sum(rate(http_server_requests_seconds_bucket[5m])) by (le, uri))
increase(zepto_payments_failed_total[1h])
hikaricp_connections_active{pool="zepto-hikari"}
```

## Health probes

`/actuator/health/liveness` (is the JVM alive) and `/actuator/health/readiness` (can it take traffic, DB and Redis up) for Docker health checks and Kubernetes probes. Details are only shown to admins, and the management port 8081 is not published outside the Docker network.

## Interview corner

<details><summary>A customer says "my payment failed". How do you investigate?</summary>

Ask for the order number or the trace id shown on the error screen. Search logs by traceId to see the whole request, including the Razorpay call and the verification result. Check `payment_webhook_events` for what Razorpay sent, and the `zepto.payments.failed` graph to see if it is one user or a spike (gateway outage).
</details>

<details><summary>Why a separate management port?</summary>

Metrics and health should not be reachable from the internet. Port 8081 is only exposed inside the Docker network for Prometheus and health checks, while nginx only proxies 8080.
</details>

## Quick revision

- traceId in MDC, `X-Request-Id`, error bodies, async threads; ECS JSON logs in prod.
- Micrometer business counters + HTTP histogram + Hikari gauges at `:8081/actuator/prometheus`.
- `--profile monitoring` starts Prometheus (9090) and Grafana (3001) with a ready dashboard.
