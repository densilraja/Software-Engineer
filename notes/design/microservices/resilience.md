# Circuit Breaker, Retry & Timeout

> In distributed systems something is always failing. Resilience patterns stop one slow or broken dependency from taking everything down: **timeouts**, **retries with backoff**, **circuit breakers**, **bulkheads**, **rate limiters** and **fallbacks**.

## Cascading failure
```text
inventory slow (10 s) → order-service threads all waiting → order-service stops responding
→ gateway threads wait on orders → whole site down
```

## Patterns
| Pattern | What it does |
|---|---|
| **Timeout** | Never wait forever; fail fast (e.g. 800 ms) |
| **Retry** | Retry transient failures with **exponential backoff + jitter**, only for idempotent calls |
| **Circuit breaker** | After too many failures, stop calling for a while and fail fast |
| **Bulkhead** | Separate thread pools/semaphores per dependency so one can't exhaust all |
| **Rate limiter** | Cap calls per period to protect a dependency |
| **Fallback** | Cached/default response or degraded feature |

## Circuit breaker states
```text
CLOSED  --failure rate ≥ 50% over last 20 calls-->  OPEN
OPEN    --after 30 s wait-->                        HALF_OPEN
HALF_OPEN --trial calls succeed--> CLOSED   | --fail--> OPEN
```

## Resilience4j with Spring Boot
```java
@CircuitBreaker(name = "inventory", fallbackMethod = "stockFallback")
@Retry(name = "inventory")
@TimeLimiter(name = "inventory")
public CompletableFuture<Stock> stock(String sku) { return CompletableFuture.supplyAsync(() -> client.stock(sku)); }

CompletableFuture<Stock> stockFallback(String sku, Throwable t) {
  return CompletableFuture.completedFuture(Stock.unknown(sku));   // show "check availability"
}
```
```yaml
resilience4j:
  circuitbreaker.instances.inventory:
    sliding-window-size: 20
    failure-rate-threshold: 50
    wait-duration-in-open-state: 30s
    permitted-number-of-calls-in-half-open-state: 3
  retry.instances.inventory:
    max-attempts: 3
    wait-duration: 200ms
    enable-exponential-backoff: true
  timelimiter.instances.inventory.timeout-duration: 800ms
```

## Retry storms
Retries at every layer multiply load (3 layers × 3 retries = 27 calls). Retry at one layer, use budgets, add jitter, and respect `Retry-After`.

## Interview questions
<details><summary>Why add jitter to backoff?</summary>So many clients don't retry at the same instants and hammer the recovering service in synchronized waves.</details>
<details><summary>What does the half-open state do?</summary>Allows a few trial requests after the wait; if they succeed the circuit closes, otherwise it opens again.</details>
<details><summary>Should you retry a POST payment?</summary>Only if the operation is idempotent, e.g. with an idempotency key the server uses to deduplicate.</details>

## Quick recap
- Timeouts everywhere; retries with backoff+jitter for idempotent calls.
- Circuit breaker: closed → open → half-open.
- Bulkheads and fallbacks contain the blast radius.
