# Circuit Breaker, Retry & Timeout

> **Level:** Intermediate · In distributed systems something is always failing.

## In one line

In distributed systems something is always failing.

## Real-life analogy

Think of microservices like a food court instead of one giant kitchen: each stall cooks its own dish, and if the dosa stall closes, the biryani stall keeps serving.

## Why it exists

- **Without it:** Without **Circuit Breaker, Retry & Timeout**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** In distributed systems something is always failing.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Product page** → **order-service** (`GET stock`): Normal traffic.
2. **order-service** → **Circuit breaker** (`call through breaker`): The breaker is CLOSED: calls pass.
3. **Circuit breaker** → **inventory-service** (`request`): Inventory has a problem.
4. **inventory-service** → **Circuit breaker** (`timeout after 800 ms`): The time limiter stops the wait (no thread pile-up).
5. **Circuit breaker** (`failure rate 60% ≥ 50% → OPEN`): After enough failures in the sliding window the circuit opens.
6. **order-service** → **Circuit breaker** (`next call`): Another request arrives.

## Small example

```java
@CircuitBreaker(name = "inventory", fallbackMethod = "stockFallback")
@Retry(name = "inventory")
@TimeLimiter(name = "inventory")
public CompletableFuture<Stock> stock(String sku) { return CompletableFuture.supplyAsync(() -> client.stock(sku)); }

CompletableFuture<Stock> stockFallback(String sku, Throwable t) {
  return CompletableFuture.completedFuture(Stock.unknown(sku));   // show "check availability"
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Cascading failure

```text
inventory slow (10 s) → order-service threads all waiting → order-service stops responding
→ gateway threads wait on orders → whole site down
```

### Circuit breaker states

```text
CLOSED  --failure rate ≥ 50% over last 20 calls-->  OPEN
OPEN    --after 30 s wait-->                        HALF_OPEN
HALF_OPEN --trial calls succeed--> CLOSED   | --fail--> OPEN
```

### Resilience4j with Spring Boot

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

## Real project use

In a **large food delivery platform**, separate teams own Orders, Delivery, and Payments using this pattern so one team can ship without blocking another.

## Common mistakes

- Skipping the basics of **Circuit Breaker, Retry & Timeout** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Circuit Breaker, Retry & Timeout** locally.
- Copying a snippet from the internet without checking how **Circuit Breaker, Retry & Timeout** behaves under real production load.

## Interview corner

<details><summary>Why add jitter to backoff?</summary>
So many clients don't retry at the same instants and hammer the recovering service in synchronized waves.
</details>

<details><summary>What does the half-open state do?</summary>
Allows a few trial requests after the wait; if they succeed the circuit closes, otherwise it opens again.
</details>

<details><summary>Should you retry a POST payment?</summary>
Only if the operation is idempotent, e.g. with an idempotency key the server uses to deduplicate.
</details>

## Quick revision

- **What it is:** In distributed systems something is always failing.
- Timeouts everywhere; retries with backoff+jitter for idempotent calls.
- Circuit breaker: closed → open → half-open.
- Bulkheads and fallbacks contain the blast radius.
- **Watch out:** Skipping the basics of Circuit Breaker, Retry & Timeout and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| Pattern | What it does |
|---|---|
| **Timeout** | Never wait forever; fail fast (e.g. 800 ms) |
| **Retry** | Retry transient failures with **exponential backoff + jitter**, only for idempotent calls |
| **Circuit breaker** | After too many failures, stop calling for a while and fail fast |
| **Bulkhead** | Separate thread pools/semaphores per dependency so one can't exhaust all |
| **Rate limiter** | Cap calls per period to protect a dependency |
| **Fallback** | Cached/default response or degraded feature |

</details>
