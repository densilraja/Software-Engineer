# Design: URL Shortener

> **Level:** Advanced · Design a service like a link shortener: POST a long URL, get https://sho.rt/aZ3kP9; visiting it redirects to the original.

## In one line

Design a service like a link shortener: POST a long URL, get https://sho.rt/aZ3kP9; visiting it redirects to the original.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **Design: URL Shortener**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Design a service like a link shortener: POST a long URL, get https://sho.rt/aZ3kP9; visiting it redirects to the original.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **LB / edge** (`POST {url}`): A user submits a long URL.
2. **LB / edge** → **Create service** (`route`): Writes are only ~1% of traffic.
3. **Create service** → **ID generator** (`next id`): Unique 64-bit id, e.g.
4. **Create service** (`base62 → aZ3kP9`): Encode to a short code (optionally scrambled to be unguessable).
5. **Create service** → **Links DB** (`INSERT (code, url)`): Unique code guaranteed by the id generator.
6. **Create service** → **Client** (`https://sho.rt/aZ3kP9`): Returned to the user.

## Small example

```java
// Minimal example: Design: URL Shortener
String base62(long n) {
  String a = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  StringBuilder sb = new StringBuilder();
  do { sb.append(a.charAt((int) (n % 62))); n /= 62; } while (n > 0);
  return sb.reverse().toString();
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### 2. Estimates

```text
100M new links/month ≈ 40 writes/s (peak ~200/s)
read:write = 100:1 → ~4,000 redirects/s (peak ~20k/s)
5 years: 6B links × ~500 B ≈ 3 TB
base62, 7 chars → 62^7 ≈ 3.5 trillion codes: plenty
```

### 3. API

```http
POST /api/links   {"url": "https://…", "alias": "java-notes", "expiresAt": "…"}  → 201 {"short": "https://sho.rt/java-notes"}
GET  /{code}      → 301/302 Location: https://…
```
301 (permanent) is cached by browsers (fewer hits, weaker analytics); **302** keeps every click visible.

### 6. Architecture

```text
client → CDN/edge → LB → redirect service → Redis (code → url) → DB on miss
                        → create service → ID generator → DB
click events → Kafka → analytics consumers → OLAP store
```
- Cache hot codes (80/20 rule); TTL + LRU.
- Analytics async so redirects stay fast.
- Rate-limit creation; scan for malware/phishing URLs.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Non-functional: low redirect latency (< 20 ms server-side), high availability, links never collide, not guessable for private links.
- Skipping the basics of **Design: URL Shortener** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Design: URL Shortener** locally.

## Interview corner

<details><summary>301 or 302?</summary>
302 if you need analytics and control (each click reaches you); 301 to reduce load when analytics don't matter.
</details>

<details><summary>How do you avoid collisions?</summary>
Use a unique id generator and base62-encode it, or enforce a unique constraint and retry when hashing/random codes collide.
</details>

<details><summary>Explain Design: URL Shortener in simple words.</summary>
Design a service like a link shortener: POST a long URL, get https://sho.rt/aZ3kP9; visiting it redirects to the original. Think of it like this: Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.
</details>

## Quick revision

- **What it is:** Design a service like a link shortener: POST a long URL, get https://sho.rt/aZ3kP9; visiting it redirects to the original.
- Read-heavy: cache aggressively, async analytics.
- Codes from unique ids + base62 (7 chars ≈ 3.5T).
- Key-value storage, 302 redirects for tracking.
- Functional: create short link (optional custom alias, expiry), redirect, basic click analytics.

<details><summary>Quick comparison table (extra reference)</summary>

| Approach | Notes |
|---|---|
| **Counter + base62** | Unique id (Snowflake / range allocator) → base62. No collisions; sequential codes are guessable (shuffle/encrypt the id). |
| Hash (MD5/SHA) of URL, first 7 chars | Collisions possible → check and retry; same URL gives same code |
| Random 7 chars | Check existence (unique constraint) and retry |

</details>
