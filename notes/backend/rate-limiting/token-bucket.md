# Token Bucket

> **Level:** Beginner · A bucket holds up to capacity tokens and is refilled at rate tokens/second.

## In one line

A bucket holds up to capacity tokens and is refilled at rate tokens/second.

## Real-life analogy

Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.

## Why it exists

- **Without it:** Without **Token Bucket**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A bucket holds up to capacity tokens and is refilled at rate tokens/second.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Burst**

1. **Ravi's app** → **Limiter** (`5 refreshes at once`): Ravi taps refresh 5 times while waiting for his food.
2. **Limiter** → **Bucket** (`take 5 tokens`): Each request uses one.
3. **Limiter** → **order status API** (`all 5 allowed`): Short bursts are fine.
4. **Ravi's app** → **Limiter** (`6th tap`): One more.
5. **Limiter** → **429** (`no tokens, 429`): Empty bucket. The app shows the last known status.

**Refill**

6. **Refill** (`2 seconds pass`): Nothing runs in the background. Refill is calculated on the next request.
7. **Refill** → **Bucket** (`+2 tokens`): 2 seconds at 1 per second.
8. **Ravi's app** → **Limiter** (`refresh`): Ravi taps again.
9. **Limiter** → **order status API** (`allowed, 1 left`): Over time he can refresh once a second, which is plenty.

## Small example

```text
on request:
  now = clock()
  tokens = min(capacity, tokens + (now - last) * rate)   # lazy refill
  last = now
  if tokens >= 1: tokens -= 1; allow
  else: reject (retry after (1 - tokens) / rate seconds)
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Token Bucket.

## Hands-on: more code and commands

### Java implementation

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

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Skipping the basics of **Token Bucket** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Token Bucket** locally.
- Copying a snippet from the internet without checking how **Token Bucket** behaves under real production load.

## Interview corner

<details><summary>Token bucket vs leaky bucket?</summary>
Token bucket allows bursts up to capacity and limits the average rate; leaky bucket outputs at a constant rate, smoothing bursts by queueing or dropping.
</details>

<details><summary>How do you implement it without a background refill thread?</summary>
Store tokens and last-refill time; on each request add elapsed × rate (capped at capacity) before checking.
</details>

<details><summary>Explain Token Bucket in simple words.</summary>
A bucket holds up to capacity tokens and is refilled at rate tokens/second. Think of it like this: Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.
</details>

## Quick revision

- **What it is:** A bucket holds up to capacity tokens and is refilled at rate tokens/second.
- **capacity** = largest burst you accept.
- **rate** = sustained throughput.
- Weight expensive requests (e.g. a search costs 5 tokens).
- **Watch out:** Skipping the basics of Token Bucket and jumping straight into advanced tuning before measuring.

<details><summary>Quick comparison table (extra reference)</summary>

| ✅ | ❌ |
|---|---|
| Allows natural bursts | Two parameters to tune |
| O(1) memory per key (tokens + timestamp) | A full burst can still hit backends at once |
| Simple, widely used | Distributed version needs atomic updates |

</details>
