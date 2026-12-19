# Leaky Bucket

> **Level:** Beginner · Requests pour into a bucket (a FIFO queue of fixed size) and "leak" out to be processed at a constant rate.

## In one line

Requests pour into a bucket (a FIFO queue of fixed size) and "leak" out to be processed at a constant rate.

## Real-life analogy

Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.

## Why it exists

- **Without it:** Without **Leaky Bucket**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Requests pour into a bucket (a FIFO queue of fixed size) and "leak" out to be processed at a constant rate.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **Order bursts** → **Bucket (queue)** (`8 SMS arrive at once`): A burst of orders at 8 PM.
2. **Bucket (queue)** → **Dropped** (`3 overflow`): The bucket holds 5. The extra 3 are rejected and retried later.
3. **Bucket (queue)** → **Leak** (`take one every 100 ms`): A worker drains the bucket at a fixed pace.
4. **Leak** → **SMS provider** (`steady 10 per second`): The SMS provider never sees more than its contract allows, so it never blocks the account.
5. **Bucket (queue)** (`waiting adds delay`): The last SMS in the bucket waits up to 500 ms. Fine for an SMS.

## Small example

```nginx
# Minimal example: Leaky Bucket
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
server {
  location /api/ {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
  }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Leaky Bucket.

## Hands-on: more code and commands

### Algorithm (meter)

```
on request:
  level = max(0, level - (now - last) * leakRate)
  last = now
  if level + 1 <= capacity: level += 1; allow
  else: reject
```

### Queue version in Java

```java
BlockingQueue<Runnable> bucket = new ArrayBlockingQueue<>(100);       // capacity
ScheduledExecutorService leak = Executors.newSingleThreadScheduledExecutor();
leak.scheduleAtFixedRate(() -> { Runnable r = bucket.poll(); if (r != null) r.run(); },
                         0, 100, TimeUnit.MILLISECONDS);              // 10 per second

boolean accepted = bucket.offer(task);   // false → bucket full → 429
```

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Skipping the basics of **Leaky Bucket** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Leaky Bucket** locally.
- Copying a snippet from the internet without checking how **Leaky Bucket** behaves under real production load.

## Interview corner

<details><summary>When prefer leaky bucket over token bucket?</summary>
When the downstream needs a constant rate and can't absorb bursts; token bucket is better for user-facing APIs where short bursts are fine.
</details>

<details><summary>Explain Leaky Bucket in simple words.</summary>
Requests pour into a bucket (a FIFO queue of fixed size) and "leak" out to be processed at a constant rate. Think of it like this: Think of rate limiting like a ticket counter giving out 100 tokens an hour so the crowd stays orderly and the staff don't burn out.
</details>

<details><summary>When would you use Leaky Bucket in a real backend project?</summary>
On a login OTP or search endpoint, this stops bots from spamming 10,000 requests a second and racking up your SMS bill. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Requests pour into a bucket (a FIFO queue of fixed size) and "leak" out to be processed at a constant rate.
- Downstream that can only handle a steady rate (legacy system, SMS provider, payment gateway with strict TPS).
- Traffic shaping on networks.
- **Watch out:** Skipping the basics of Leaky Bucket and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `8 arrive` and finishes at `waiting adds latency`.

<details><summary>Quick comparison table (extra reference)</summary>

| ✅ | ❌ |
|---|---|
| Smooth, predictable output | Bursts are delayed or dropped, even if capacity is free |
| Simple | Queued requests add latency; old requests may starve new ones |

</details>
