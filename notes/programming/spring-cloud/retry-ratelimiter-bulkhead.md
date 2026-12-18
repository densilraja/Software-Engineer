# Resilience4j Retry, Rate Limiter, Bulkhead & TimeLimiter

> **Level:** Advanced · Four small patterns that protect a service from flaky, slow or overloaded dependencies, and the order to stack them in.

## In one line

Retry handles blips, TimeLimiter caps waiting, RateLimiter caps call rate, and Bulkhead caps how many calls run at once.

## Real-life analogy

A busy bank. Retry is calling the helpline again if the line drops. TimeLimiter is hanging up after five minutes on hold. Rate limiter is the token machine that lets only so many customers per minute reach the counter. Bulkhead is keeping separate queues for loans and deposits, so a jam in loans doesn't block someone who just wants to deposit cash.

## Why it exists

- **Without them:** one flaky partner API causes failed checkouts on every blip, one slow API holds every thread, and a burst of traffic breaks the partner's rate limit and gets you blocked.
- **With them:** blips are retried, slow calls are cut off, the call rate stays under the agreed limit, and one bad dependency can't take all your threads.

## How it works

Each numbered step below matches one move in the animation above.

**Flaky dependency**

1. **Checkout API** → **Bulkhead** (`quote()`): The bulkhead allows at most 20 concurrent calls to shipping, so it can't eat every thread.
2. **Bulkhead** → **Rate limiter** (`permit?`): The rate limiter keeps us under the partner's 50 calls per second.
3. **Rate limiter** → **Retry** (`call`): Retry wraps the actual call.
4. **Retry** → **shipping-service** (`attempt 1`): A 503 comes back.
5. **Retry** → **shipping-service** (`attempt 2 after 200ms`): Wait with exponential backoff and jitter, then try again.
6. **Retry** → **shipping-service** (`attempt 3 after 400ms`): The third try works. Only retry idempotent calls and transient errors.

**Overload**

7. **Checkout API** → **Bulkhead** (`21st concurrent call`): The bulkhead is full: BulkheadFullException, handled by a fallback.
8. **Rate limiter** → **Checkout API** (`RequestNotPermitted`): Above the rate limit, calls fail fast instead of breaking the partner's limit.

## Small example

```java
@Service
class ShippingQuotes {
    @Bulkhead(name = "shipping")
    @RateLimiter(name = "shipping")
    @Retry(name = "shipping", fallbackMethod = "flatRate")
    public Quote quote(Address to, Weight w) {
        return shippingClient.quote(to, w);
    }

    private Quote flatRate(Address to, Weight w, Throwable t) {
        return Quote.flat(new BigDecimal("49.00"));
    }
}
```

```yaml
resilience4j:
  retry.instances.shipping:
    max-attempts: 3
    wait-duration: 200ms
    enable-exponential-backoff: true
    exponential-backoff-multiplier: 2
    retry-exceptions: [java.io.IOException, org.springframework.web.client.HttpServerErrorException]
  ratelimiter.instances.shipping:
    limit-for-period: 50
    limit-refresh-period: 1s
    timeout-duration: 0
  bulkhead.instances.shipping:
    max-concurrent-calls: 20
    max-wait-duration: 0
  timelimiter.instances.shipping:
    timeout-duration: 2s
```

**Expected output** (log with retry events on):

```text
Retry 'shipping', waiting PT0.2S until attempt '2'. Last attempt failed: 503 Service Unavailable
Retry 'shipping', waiting PT0.4S until attempt '3'. Last attempt failed: 503 Service Unavailable
Retry 'shipping' recorded a successful retry attempt. Number of retry attempts: '2'
```

## Hands-on: more code and commands

### Which pattern for which problem

| Problem | Pattern | Key setting |
|---|---|---|
| Random short failures | Retry | attempts, backoff, which exceptions |
| Calls that hang | TimeLimiter (or client timeout) | timeout-duration |
| Partner limits you to N/s | RateLimiter | limit-for-period |
| One dependency can exhaust threads | Bulkhead | max-concurrent-calls |
| Sustained outage | CircuitBreaker | failure-rate-threshold |

### Order of decoration

Resilience4j applies them (outermost first) as: **Retry → CircuitBreaker → RateLimiter → TimeLimiter → Bulkhead → your call**. So each retry attempt is checked by the circuit breaker, and the breaker stops retries once it opens.

### Programmatic use (no annotations)

```java
Supplier<Quote> call = () -> shippingClient.quote(to, w);
Supplier<Quote> safe = Decorators.ofSupplier(call)
    .withBulkhead(bulkhead)
    .withRateLimiter(rateLimiter)
    .withCircuitBreaker(circuitBreaker)
    .withRetry(retry)
    .withFallback(List.of(CallNotPermittedException.class, BulkheadFullException.class),
                  t -> Quote.flat(new BigDecimal("49.00")))
    .decorate();
Quote q = safe.get();
```

## Real project use

A checkout service calls a shipping partner that allows 50 requests per second and sometimes returns 503. The team retries only GET quotes (idempotent) with backoff and jitter, rate-limits to 45 per second for safety margin, isolates the calls in a bulkhead of 20, and falls back to a flat shipping fee so customers can still check out.

## Common mistakes

- Retrying non-idempotent operations like "charge card" without an idempotency key.
- Retrying 4xx errors that will never succeed.
- Retries without backoff and jitter, which turns a small outage into a retry storm.
- Several layers all retrying (client, gateway, service mesh), multiplying the number of attempts.

## Interview corner

<details><summary>When should you not retry?</summary>
For non-idempotent operations without an idempotency key, for client errors like 400 or 404, and when the downstream is clearly overloaded (circuit open), because retries add load.
</details>

<details><summary>What is the bulkhead pattern?</summary>
Isolating resources per dependency, for example a limit of concurrent calls or a separate thread pool, so one slow dependency cannot consume all threads and take down unrelated features.
</details>

<details><summary>Why add jitter to backoff?</summary>
Without jitter, many clients that failed together retry together at the same moments, creating spikes. Random jitter spreads retries out.
</details>

<details><summary>Rate limiter in your service vs in the gateway?</summary>
A gateway rate limiter protects you from your clients. A Resilience4j rate limiter on an outgoing call protects a dependency (and your contract with it) from you.
</details>

## Quick revision

- **Retry:** idempotent calls, transient errors, exponential backoff with jitter.
- **TimeLimiter:** cap waiting time.
- **RateLimiter:** cap outgoing calls per second.
- **Bulkhead:** cap concurrent calls per dependency.
- **Order:** Retry → CircuitBreaker → RateLimiter → TimeLimiter → Bulkhead.
