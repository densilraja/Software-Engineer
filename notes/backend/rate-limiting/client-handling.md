# Responses, Headers & Client Handling

> A rate limiter should tell clients **that** they were limited, **how much** quota remains, and **when** to retry. Good clients respect it with **exponential backoff and jitter**.

## Server response
```http
HTTP/1.1 429 Too Many Requests
Retry-After: 12
RateLimit-Policy: 100;w=60
RateLimit: limit=100, remaining=0, reset=12
Content-Type: application/problem+json

{"type":"https://api.example.com/errors/rate-limit","title":"Too many requests","detail":"Limit 100 per minute for this API key"}
```
- `429` for rate limits; `503` + `Retry-After` for overload/maintenance.
- `RateLimit` / `RateLimit-Policy` are the IETF draft headers; many APIs still use `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`.
- Include headers on **successful** responses too so clients can pace themselves.

## Spring example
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

## Client behaviour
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

## Quotas & tiers
Plans (free 100/min, pro 1000/min), per-endpoint costs, monthly quotas, burst allowances. Communicate limits in docs and dashboards.

## Interview questions
<details><summary>What should a client do on 429?</summary>Stop, wait for Retry-After (or exponential backoff with jitter), then retry a limited number of times; slow its overall request rate.</details>
<details><summary>Why add jitter to backoff?</summary>Without it, all throttled clients retry at the same moments, creating synchronized spikes that cause more throttling.</details>

## Quick recap
429 + Retry-After + RateLimit headers on the server; exponential backoff with jitter and capped retries on the client.
