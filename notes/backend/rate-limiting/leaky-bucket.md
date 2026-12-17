# Leaky Bucket

> Requests pour into a bucket (a **FIFO queue** of fixed size) and "leak" out to be processed at a **constant rate**. If the bucket is full, new requests are dropped. Output is perfectly smooth — good for protecting a fragile downstream.

## Two flavours
1. **Queue (shaper)**: requests wait in a queue, a worker processes them at a fixed rate. Adds latency, never bursts downstream.
2. **Meter (policer)**: like a counter that drains at rate r; a request is allowed if `level + 1 ≤ capacity`. No queue, behaves like a token bucket viewed upside-down. NGINX `limit_req` is a leaky bucket (with optional `burst` queue).

## Algorithm (meter)
```
on request:
  level = max(0, level - (now - last) * leakRate)
  last = now
  if level + 1 <= capacity: level += 1; allow
  else: reject
```

## NGINX example
```nginx
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
server {
  location /api/ {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
  }
}
```
`burst=20` queues up to 20 extra; `nodelay` serves them immediately but still counts them.

## Queue version in Java
```java
BlockingQueue<Runnable> bucket = new ArrayBlockingQueue<>(100);       // capacity
ScheduledExecutorService leak = Executors.newSingleThreadScheduledExecutor();
leak.scheduleAtFixedRate(() -> { Runnable r = bucket.poll(); if (r != null) r.run(); },
                         0, 100, TimeUnit.MILLISECONDS);              // 10 per second

boolean accepted = bucket.offer(task);   // false → bucket full → 429
```

## When to use
- Downstream that can only handle a steady rate (legacy system, SMS provider, payment gateway with strict TPS).
- Traffic shaping on networks.

## Pros / cons
| ✅ | ❌ |
|---|---|
| Smooth, predictable output | Bursts are delayed or dropped, even if capacity is free |
| Simple | Queued requests add latency; old requests may starve new ones |

## Interview questions
<details><summary>When prefer leaky bucket over token bucket?</summary>When the downstream needs a constant rate and can't absorb bursts; token bucket is better for user-facing APIs where short bursts are fine.</details>

## Quick recap
Fixed-size queue drained at a constant rate; overflow dropped. Smooths traffic at the cost of latency.
