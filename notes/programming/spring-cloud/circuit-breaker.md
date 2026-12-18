# Resilience4j Circuit Breaker

> **Level:** Intermediate · A circuit breaker stops calling a failing service for a while, returns a fallback instead, and tests carefully before trusting it again.

## In one line

When a dependency keeps failing, the circuit breaker opens and fails fast, so your service stays healthy instead of waiting on timeouts.

## Real-life analogy

The electrical fuse in your house. When there is a short circuit, the fuse trips so the wiring doesn't burn. You don't keep plugging the iron back in every second; you wait, then try once, and only switch everything back on if that works.

## Why it exists

- **Without it:** a slow payment service makes every checkout thread wait 30 seconds. Threads pile up, the order service runs out of them, and the failure spreads to everything that calls it.
- **With it:** after enough failures, calls stop immediately with a fallback, the struggling service gets breathing room, and the breaker checks for recovery on its own.

## How it works

Each numbered step below matches one move in the animation above.

**Closed**

1. **order-service** → **Circuit breaker** (`charge()`): Every call passes through the breaker, which records success or failure.
2. **Circuit breaker** → **payment-service** (`call`): CLOSED: calls go through normally.
3. **payment-service** → **Circuit breaker** (`5 of 10 failed`): Failures in the last 10 calls reach the 50% threshold.

**Open**

4. **Circuit breaker** (`OPEN for 30s`): The breaker opens. No calls reach payment-service now, giving it time to recover.
5. **Circuit breaker** → **Fallback** (`fail fast`): Callers get the fallback immediately instead of waiting for timeouts and piling up threads.
6. **Circuit breaker** → **Actuator** (`state=OPEN`): The state change is visible in metrics and logs, so you can alert on it.

**Half-open**

7. **Circuit breaker** (`HALF_OPEN`): After the wait, a few trial calls are let through.
8. **Circuit breaker** → **payment-service** (`3 trial calls`): If they succeed the breaker closes again; if they fail it goes back to OPEN.

## Small example

```java
@Service
class PaymentGateway {
    private final PaymentClient client;
    PaymentGateway(PaymentClient client) { this.client = client; }

    @CircuitBreaker(name = "payments", fallbackMethod = "pending")
    public PaymentResult charge(Order o) {
        return client.charge(new ChargeRequest(o.id(), o.total()));
    }

    private PaymentResult pending(Order o, Throwable t) {
        log.warn("payment unavailable for order {}: {}", o.id(), t.toString());
        return PaymentResult.pending(o.id());          // retry later from a job
    }
}
```

```yaml
resilience4j.circuitbreaker.instances.payments:
  sliding-window-type: COUNT_BASED
  sliding-window-size: 10
  minimum-number-of-calls: 5
  failure-rate-threshold: 50
  slow-call-duration-threshold: 2s
  slow-call-rate-threshold: 50
  wait-duration-in-open-state: 30s
  permitted-number-of-calls-in-half-open-state: 3
management.health.circuitbreakers.enabled: true
```

**Expected output** (`curl localhost:8080/actuator/circuitbreakers`):

```json
{"circuitBreakers":{"payments":{"state":"OPEN","failureRate":"60.0%","slowCallRate":"0.0%",
 "bufferedCalls":10,"failedCalls":6,"notPermittedCalls":42}}}
```

## Hands-on: more code and commands

### The states

| State | Calls go through? | Moves to |
|---|---|---|
| CLOSED | yes, results recorded | OPEN when failure or slow-call rate passes the threshold |
| OPEN | no, fail fast with `CallNotPermittedException` | HALF_OPEN after `wait-duration-in-open-state` |
| HALF_OPEN | a few trial calls | CLOSED if they succeed, OPEN if they fail |

### Count only real failures

```yaml
resilience4j.circuitbreaker.instances.payments:
  record-exceptions:
    - java.io.IOException
    - java.util.concurrent.TimeoutException
    - org.springframework.web.client.HttpServerErrorException
  ignore-exceptions:
    - com.shop.CardDeclinedException     # a business "no" is not an outage
```

### Watch it

```bash
curl localhost:8080/actuator/circuitbreakerevents/payments | jq '.circuitBreakerEvents[-3:]'
curl -s localhost:8080/actuator/prometheus | grep resilience4j_circuitbreaker_state
```

## Real project use

A ride-hailing app calls a maps API for ETAs. When the provider has an outage, the breaker opens within seconds and the app shows "ETA unavailable" from the fallback instead of spinning. An alert fires on the state metric, and after the provider recovers the half-open trial calls close the breaker automatically.

## Common mistakes

- Counting business errors (card declined, 404 not found) as failures, which opens the breaker when the service is fine.
- No timeout on the call, so "slow" never turns into a failure. Pair it with a TimeLimiter or client timeout.
- A fallback that calls another remote service that can also fail.
- One shared breaker for unrelated endpoints, so one bad endpoint blocks all of them.

## Interview corner

<details><summary>Explain the three circuit breaker states.</summary>
CLOSED lets calls through and records results. When the failure or slow-call rate in the sliding window passes the threshold it goes OPEN and rejects calls immediately. After a wait it goes HALF_OPEN and allows a few trial calls; success closes it, failure opens it again.
</details>

<details><summary>Circuit breaker vs retry?</summary>
Retry helps with short, random failures by trying again. A circuit breaker helps with sustained failures by stopping calls. Combined, the retry should sit inside the breaker so retries count toward the failure rate and stop when it opens.
</details>

<details><summary>What makes a good fallback?</summary>
Something local and safe: cached data, a default value, a "pending" status processed later, or a clear error message. Not another remote call that can fail in the same way.
</details>

<details><summary>Why did Resilience4j replace Hystrix?</summary>
Hystrix is in maintenance mode. Resilience4j is lightweight, functional, built for Java 8+, modular (use only what you need) and integrates with Spring Boot, Micrometer and reactive types.
</details>

## Quick revision

- **CLOSED → OPEN** when the failure or slow-call rate passes the threshold.
- **OPEN:** fail fast for `wait-duration`, then **HALF_OPEN** trial calls.
- **Record infrastructure errors**, ignore business errors.
- **Fallbacks:** local and safe.
- **Expose state** via Actuator and alert on OPEN.
