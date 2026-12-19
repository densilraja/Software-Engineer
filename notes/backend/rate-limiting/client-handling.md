# Responses, Headers & Client Handling

> **Level:** Intermediate · A rate limiter should tell clients that they were limited, how much quota remains, and when to retry.

## In one line

A rate limiter should tell clients that they were limited, how much quota remains, and when to retry.

## Real-life analogy

Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.

## Why it exists

- **Without it:** Without **Responses, Headers & Client Handling**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A rate limiter should tell clients that they were limited, how much quota remains, and when to retry.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Throttled**

1. **food app** → **coupon API** (`GET /coupons`): During a sale everyone opens coupons at 9:00 PM.
2. **coupon API** → **Headers** (`429 Too Many Requests`): This user's quota for the minute is used.
3. **Headers** → **food app** (`Retry-After: 12`): The server says exactly when to come back.
4. **food app** → **Wait** (`wait 12 s + random jitter`): Jitter spreads out retries so a million phones do not all retry at 9:00:12.
5. **food app** → **coupon API** (`retry`): Try again.
6. **coupon API** → **food app** (`200, remaining 99`): Coupons load.

**Still failing**

7. **food app** → **coupon API** (`retry at 0.5, 1, 2, 4 s`): No Retry-After header, so exponential backoff.
8. **food app** → **Give up** (`stop after 5 tries`): Show "Coupons are busy, try in a minute" instead of hammering the server.

## Small example

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 12
RateLimit-Policy: 100;w=60
RateLimit: limit=100, remaining=0, reset=12
Content-Type: application/problem+json

{"type":"https://api.example.com/errors/rate-limit","title":"Too many requests","detail":"Limit 100 per minute for this API key"}
```

**Expected output:** HTTP/1.1 200 OK (with JSON body or expected status header)

## Hands-on: more code and commands

### Spring example

```java
@GetMapping("/api/search")
ResponseEntity<?> search(@RequestHeader("X-Api-Key") String key, @RequestParam String q) {
    ConsumptionProbe probe = buckets.resolve(key).tryConsumeAndReturnRemaining(1);
    if (!probe.isConsumed()) {
        long wait = TimeUnit.NANOSECONDS.toSeconds(probe.getNanosToWaitForRefill()) + 1;
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS)
                .header(HttpHeaders.RETRY_AFTER, String.valueOf(wait)).build();
    }
    return ResponseEntity.ok().header("X-RateLimit-Remaining", String.valueOf(probe.getRemainingTokens()))
            .body(service.search(q));
}
```

### Client behaviour

```java
RetryConfig cfg = RetryConfig.custom()
    .maxAttempts(5)
    .intervalFunction(IntervalFunction.ofExponentialRandomBackoff(500, 2.0, 0.5))  // 0.5s, 1s, 2s… ±50%
    .retryOnResult(r -> ((HttpResponse<?>) r).statusCode() == 429)
    .build();
```
- Honour `Retry-After` when present.
- **Jitter** spreads retries so clients don't all return at the same instant.
- Cap retries; give up with a clear error.
- Only retry **idempotent** requests (or use idempotency keys).

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- **Jitter** spreads retries so clients don't all return at the same instant.
- Skipping the basics of **Responses, Headers & Client Handling** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Responses, Headers & Client Handling** locally.

## Interview corner

<details><summary>What should a client do on 429?</summary>
Stop, wait for Retry-After (or exponential backoff with jitter), then retry a limited number of times; slow its overall request rate.
</details>

<details><summary>Why add jitter to backoff?</summary>
Without it, all throttled clients retry at the same moments, creating synchronized spikes that cause more throttling.
</details>

<details><summary>Explain Responses, Headers & Client Handling in simple words.</summary>
A rate limiter should tell clients that they were limited, how much quota remains, and when to retry. Think of it like this: Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.
</details>

## Quick revision

- **What it is:** A rate limiter should tell clients that they were limited, how much quota remains, and when to retry.
- `429` for rate limits; `503` + `Retry-After` for overload/maintenance.
- `RateLimit` / `RateLimit-Policy` are the IETF draft headers; many APIs still use `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`.
- Include headers on **successful** responses too so clients can pace themselves.
- Honour `Retry-After` when present.
