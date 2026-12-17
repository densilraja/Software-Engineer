# Token Bucket

> A bucket holds up to **capacity** tokens and is refilled at **rate** tokens/second. Each request takes a token; no token → reject (HTTP 429). It allows **bursts** up to the capacity while enforcing an average rate. Used by AWS API Gateway, Stripe, NGINX-like limiters and Guava/Bucket4j.

## Algorithm
```
on request:
  now = clock()
  tokens = min(capacity, tokens + (now - last) * rate)   # lazy refill
  last = now
  if tokens >= 1: tokens -= 1; allow
  else: reject (retry after (1 - tokens) / rate seconds)
```
No timer needed — refill is computed on each request.

## Java implementation
```java
public final class TokenBucket {
    private final long capacity;
    private final double refillPerNano;
    private double tokens;
    private long last = System.nanoTime();

    public TokenBucket(long capacity, double perSecond) {
        this.capacity = capacity;
        this.refillPerNano = perSecond / 1_000_000_000.0;
        this.tokens = capacity;
    }

    public synchronized boolean tryConsume() {
        long now = System.nanoTime();
        tokens = Math.min(capacity, tokens + (now - last) * refillPerNano);
        last = now;
        if (tokens >= 1) { tokens -= 1; return true; }
        return false;
    }
}
// capacity 10, 5/s → bursts of 10, then steady 5 requests per second
```
Libraries: **Bucket4j** (with Redis/Hazelcast backends), **Resilience4j RateLimiter**, Guava `RateLimiter` (smooth, blocking).

## Tuning
- **capacity** = largest burst you accept.
- **rate** = sustained throughput.
- Weight expensive requests (e.g. a search costs 5 tokens).

## Pros / cons
| ✅ | ❌ |
|---|---|
| Allows natural bursts | Two parameters to tune |
| O(1) memory per key (tokens + timestamp) | A full burst can still hit backends at once |
| Simple, widely used | Distributed version needs atomic updates |

## Interview questions
<details><summary>Token bucket vs leaky bucket?</summary>Token bucket allows bursts up to capacity and limits the average rate; leaky bucket outputs at a constant rate, smoothing bursts by queueing or dropping.</details>
<details><summary>How do you implement it without a background refill thread?</summary>Store tokens and last-refill time; on each request add elapsed × rate (capped at capacity) before checking.</details>

## Quick recap
Capacity = burst, rate = average. Lazy refill per request; reject when empty; O(1) state per client.
