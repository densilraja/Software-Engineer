# Design: URL Shortener

> Design a service like a link shortener: `POST` a long URL, get `https://sho.rt/aZ3kP9`; visiting it **redirects** to the original. Very read-heavy, latency-sensitive, simple data model.

## 1. Requirements
- Functional: create short link (optional custom alias, expiry), redirect, basic click analytics.
- Non-functional: low redirect latency (< 20 ms server-side), high availability, links never collide, not guessable for private links.

## 2. Estimates
```text
100M new links/month ≈ 40 writes/s (peak ~200/s)
read:write = 100:1 → ~4,000 redirects/s (peak ~20k/s)
5 years: 6B links × ~500 B ≈ 3 TB
base62, 7 chars → 62^7 ≈ 3.5 trillion codes: plenty
```

## 3. API
```http
POST /api/links   {"url": "https://…", "alias": "java-notes", "expiresAt": "…"}  → 201 {"short": "https://sho.rt/java-notes"}
GET  /{code}      → 301/302 Location: https://…
```
301 (permanent) is cached by browsers (fewer hits, weaker analytics); **302** keeps every click visible.

## 4. Generating codes
| Approach | Notes |
|---|---|
| **Counter + base62** | Unique id (Snowflake / range allocator) → base62. No collisions; sequential codes are guessable (shuffle/encrypt the id). |
| Hash (MD5/SHA) of URL, first 7 chars | Collisions possible → check and retry; same URL gives same code |
| Random 7 chars | Check existence (unique constraint) and retry |

```java
String base62(long n) {
  String a = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
  StringBuilder sb = new StringBuilder();
  do { sb.append(a.charAt((int) (n % 62))); n /= 62; } while (n > 0);
  return sb.reverse().toString();
}
```

## 5. Data model
`links(code PK, long_url, user_id, created_at, expires_at)`: key-value access → DynamoDB/Cassandra or sharded PostgreSQL by code.

## 6. Architecture
```text
client → CDN/edge → LB → redirect service → Redis (code → url) → DB on miss
                        → create service → ID generator → DB
click events → Kafka → analytics consumers → OLAP store
```
- Cache hot codes (80/20 rule); TTL + LRU.
- Analytics async so redirects stay fast.
- Rate-limit creation; scan for malware/phishing URLs.

## 7. Deep dives
Custom aliases (unique check), expiry (TTL + lazy check), hot links (CDN edge caching of redirects), multi-region read replicas.

## Interview questions
<details><summary>301 or 302?</summary>302 if you need analytics and control (each click reaches you); 301 to reduce load when analytics don't matter.</details>
<details><summary>How do you avoid collisions?</summary>Use a unique id generator and base62-encode it, or enforce a unique constraint and retry when hashing/random codes collide.</details>

## Quick recap
- Read-heavy: cache aggressively, async analytics.
- Codes from unique ids + base62 (7 chars ≈ 3.5T).
- Key-value storage, 302 redirects for tracking.
