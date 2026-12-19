# Testing Rate Limits

> **Level:** Beginner · A rate limiter you haven't tested is a guess.

## In one line

A rate limiter you haven't tested is a guess.

## Real-life analogy

Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two seconds.

## Why it exists

- **Without it:** Without **Testing Rate Limits**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A rate limiter you haven't tested is a guess.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:
1. **hey / xargs -P 50** → **OTP API + limiter** (`50 parallel requests`): Simulate a bot asking for OTPs.
2. **OTP API + limiter** → **Redis** (`atomic INCR / Lua`): Every instance uses the same counter.
3. **OTP API + limiter** → **20 × 200** (`first 20 allowed`): 20 OTPs sent.
4. **OTP API + limiter** → **30 × 429** (`rest limited`): 30 got 429. Check the headers with curl -si.
5. **hey / xargs -P 50** → **Redis** (`redis-cli GET / TTL`): The counter shows 50 and expires at the end of the window.

## Small example

```bash
# 20 requests, print status codes and rate-limit headers
for i in $(seq 1 20); do
  curl -s -o /dev/null -w "%{http_code} " -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk
done; echo

curl -si -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk | grep -iE 'HTTP/|ratelimit|retry-after'
```

**Expected output:** Prints the command output and exits with status code `0` (success).

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Skipping the basics of **Testing Rate Limits** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Testing Rate Limits** locally.
- Copying a snippet from the internet without checking how **Testing Rate Limits** behaves under real production load.

## Interview corner

<details><summary>How would you verify a distributed rate limiter works across instances?</summary>
Run several app instances behind a load balancer, fire concurrent load with hey/k6 using one API key, and confirm the total accepted per window matches the limit and that Redis counters reflect all instances.
</details>

<details><summary>Explain Testing Rate Limits in simple words.</summary>
A rate limiter you haven't tested is a guess. Think of it like this: Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every number, you glance and dial in two…
</details>

<details><summary>When would you use Testing Rate Limits in a real backend project?</summary>
On a login OTP or search endpoint, this stops bots from spamming 10,000 requests a second and racking up your SMS bill. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A rate limiter you haven't tested is a guess.
- **Watch out:** Skipping the basics of Testing Rate Limits and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `50 concurrent requests` and finishes at `redis-cli GET / TTL rl:demo:…`.
- **Remember the analogy:** Think of a cheat sheet like the laminated speed-dial card stuck next to a shop phone: you do not memorize every…
- Practice **Testing Rate Limits** once with a small snippet before moving to the next lesson.

## Full command reference

```bash
seq 1 50 | xargs -P 50 -I{} curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/api/search | sort | uniq -c
#    20 200
#    30 429
```

```bash
# hey: 1000 requests, 50 concurrent
hey -n 1000 -c 50 -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk     # status code distribution

# wrk: 30 s, 4 threads, 100 connections
wrk -t4 -c100 -d30s http://localhost:8080/api/search?q=milk
```

```javascript
// ratelimit.js  →  k6 run ratelimit.js
import http from 'k6/http';
import { check } from 'k6';
export const options = { scenarios: { steady: { executor: 'constant-arrival-rate', rate: 15, timeUnit: '1s', duration: '30s', preAllocatedVUs: 20 } } };
export default function () {
  const r = http.get('http://localhost:8080/api/search?q=milk', { headers: { 'X-Api-Key': 'demo' } });
  check(r, { 'ok or limited': (res) => res.status === 200 || res.status === 429 });
}
```

```bash
redis-cli --scan --pattern 'rl:*' | head
redis-cli GET rl:demo:28900123              # fixed window counter
redis-cli TTL rl:demo:28900123
redis-cli ZCARD rl:log:demo                 # sliding log size
redis-cli HGETALL request_rate_limiter.{demo}.tokens   # Spring Cloud Gateway token bucket keys
redis-cli MONITOR | grep -i rl:             # watch limiter commands live (debug only)
```

```java
@Test
void tokenBucketAllowsBurstThenLimits() {
    TokenBucket bucket = new TokenBucket(5, 1.0);          // capacity 5, 1 token/s
    for (int i = 0; i < 5; i++) assertTrue(bucket.tryConsume());
    assertFalse(bucket.tryConsume());                     // 6th rejected
}
```
