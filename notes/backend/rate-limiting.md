# Rate Limiting

> **Level:** Beginner · protect services from overload and abuse.

## In one line

protect services from overload and abuse.

## Real-life analogy

Rate limiting is the bouncer outside a popular café counting how many people can enter per minute so the kitchen doesn't collapse.

## Why it exists

- **Without it:** Without **Rate Limiting**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** protect services from overload and abuse.

## How it works

Follow along with the animation above—each numbered step matches one move in the diagram:

1. **Client** → **API Gateway** (`GET /search`): Every request passes the limiter first.
2. **Rules** → **API Gateway** (`capacity 20, rate 10/s`): Limits are config, often per plan (free vs paid).
3. **API Gateway** → **Redis** (`EVAL token_bucket.lua`): One Lua script reads tokens and last_refill, adds (now - last) × rate tokens (capped at capacity), and takes one if available.
4. **Refill** → **Redis** (`lazy refill`): No background timer is needed.
5. **Redis** → **API Gateway** (`allowed, 17 left`): Script returns allowed=1 and the remaining tokens.
6. **API Gateway** → **Backend service** (`forward`): The backend only ever sees traffic within limits.

## Small example

```nginx
# Minimal example: Rate Limiting
limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
server {
  location /api/ {
    limit_req zone=api burst=20 nodelay;
    limit_req_status 429;
  }
}
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Rate Limiting.

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- **Throttling** (slow down) vs **rate limiting** (reject) vs **load shedding** (drop low-priority work when the system is saturated) vs **circuit breaking** (stop calling a failing dependency).
- Skipping the basics of **Rate Limiting** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Rate Limiting** locally.

## Interview corner

<details><summary>Token bucket vs leaky bucket?</summary>
Token bucket allows bursts up to capacity while enforcing an average rate. Leaky bucket outputs at a constant rate, smoothing bursts by queueing or dropping.
</details>

<details><summary>Why not a simple fixed window counter?</summary>
It allows up to 2× the limit around window boundaries. Sliding window variants or token bucket avoid that.
</details>

<details><summary>How do you make it work across many servers?</summary>
Shared state in Redis with atomic Lua scripts (or INCR + EXPIRE for fixed windows), or approximate per-node limits (global / N) with periodic sync when exactness isn't needed.
</details>

<details><summary>What if Redis is down?</summary>
Decide by risk: fail open (serve traffic, maybe with a local fallback limiter) for availability, or fail closed for security-sensitive endpoints like login. Alert either way.
</details>

<details><summary>Which status code and headers?</summary>
429 Too Many Requests with Retry-After and RateLimit-* headers.
</details>

## Quick revision

- **What it is:** protect services from overload and abuse.
- Prevent abuse (brute-force login, scraping, DDoS amplification).
- Protect shared resources and keep latency stable for everyone (fairness).
- Enforce business plans (free: 100 req/min, pro: 10k).
- Control costs of downstream paid APIs.

<details><summary>Quick comparison table (extra reference)</summary>

| Algorithm | How it works | Pros | Cons |
|---|---|---|---|
| **Token bucket** | Bucket holds up to *capacity* tokens, refilled at *rate*/s; each request takes one | Allows controlled bursts; memory O(1); widely used (AWS, Stripe) | Two parameters to tune |
| **Leaky bucket** | Requests enter a queue that drains at a constant rate | Smooth, constant output | Bursts queue up (latency) or get dropped |
| **Fixed window counter** | Count per key per window (`user:1:12:05`) | Simplest, O(1) | **Boundary burst**: 2× limit across a window edge |
| **Sliding window log** | Store each request timestamp (sorted set), count those within the window | Exact | Memory O(requests) per key |
| **Sliding window counter** | Weighted mix of current and previous window counts | Good accuracy, O(1) memory | Approximate |

</details>
