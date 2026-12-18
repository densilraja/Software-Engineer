# Testing Rate Limits

> A rate limiter you haven't tested is a guess. These commands fire controlled traffic, show the 429s and headers, and let you inspect the limiter's state in Redis.

## Quick check with curl
```bash
# 20 requests, print status codes and rate-limit headers
for i in $(seq 1 20); do
  curl -s -o /dev/null -w "%{http_code} " -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk
done; echo

curl -si -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk | grep -iE 'HTTP/|ratelimit|retry-after'
```

## Burst in parallel
```bash
seq 1 50 | xargs -P 50 -I{} curl -s -o /dev/null -w "%{http_code}\n" http://localhost:8080/api/search | sort | uniq -c
#    20 200
#    30 429
```

## Load tools
```bash
# hey: 1000 requests, 50 concurrent
hey -n 1000 -c 50 -H "X-Api-Key: demo" http://localhost:8080/api/search?q=milk     # status code distribution

# wrk: 30 s, 4 threads, 100 connections
wrk -t4 -c100 -d30s http://localhost:8080/api/search?q=milk
```
k6 script with thresholds:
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

## Inspect the limiter in Redis
```bash
redis-cli --scan --pattern 'rl:*' | head
redis-cli GET rl:demo:28900123              # fixed window counter
redis-cli TTL rl:demo:28900123
redis-cli ZCARD rl:log:demo                 # sliding log size
redis-cli HGETALL request_rate_limiter.{demo}.tokens   # Spring Cloud Gateway token bucket keys
redis-cli MONITOR | grep -i rl:             # watch limiter commands live (debug only)
```

## Unit test the algorithm (Java)
```java
@Test
void tokenBucketAllowsBurstThenLimits() {
    TokenBucket bucket = new TokenBucket(5, 1.0);          // capacity 5, 1 token/s
    for (int i = 0; i < 5; i++) assertTrue(bucket.tryConsume());
    assertFalse(bucket.tryConsume());                     // 6th rejected
}
```

## Interview questions
<details><summary>How would you verify a distributed rate limiter works across instances?</summary>Run several app instances behind a load balancer, fire concurrent load with hey/k6 using one API key, and confirm the total accepted per window matches the limit and that Redis counters reflect all instances.</details>

## Quick recap
curl loops for headers, xargs/hey/wrk/k6 for bursts and steady rates, redis-cli to inspect counters, unit tests for the algorithm itself.
