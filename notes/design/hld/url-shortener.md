# Design: URL Shortener

> **Level:** Advanced · A full design of a link shortener like bit.ly: requirements, estimates, APIs, data model, architecture, deep dives and failure modes.

## In one line

A URL shortener stores a mapping from a short code to a long URL and turns every visit to the short code into a fast redirect.

## Real-life analogy

A cloakroom token. You hand over a big coat (the long URL) and get a small numbered token (the short code). Anyone showing the token gets the coat back. The counter must never give two people the same number, and it must find the coat in seconds even when a thousand people are queuing.

## Why it exists

- **Without it:** long links break in SMS and tweets, look suspicious, and give you no idea how many people clicked them.
- **With it:** links are short and clean, can expire or be disabled, and every click is counted.
- **Why interviewers love it:** it is small enough to finish in 45 minutes but tests estimates, unique id generation, caching, read-heavy scaling and analytics.

## How it works

Each numbered step below matches one move in the animation above.

**Shorten**

1. **Client** → **LB / CDN edge** (`POST {url}`): A user submits a long URL. Writes are about 1% of traffic, so this path can be a little slower.
2. **LB / CDN edge** → **Create service** (`route`): The edge checks the per-user rate limit, then routes to the create service.
3. **Create service** → **ID generator** (`next id`): Each create-service instance grabs a block of 1,000 ids at a time, so this is usually a local counter bump, not a network call.
4. **Create service** (`base62(id) → aZ3kP9`): The numeric id is base62-encoded into a 7 character code. Unique id in, unique code out: no collision checks.
5. **Create service** → **Links DB** (`PUT code → url`): The mapping is stored with the code as the partition key, plus owner and expiry.
6. **Create service** → **Client** (`201 sho.rt/aZ3kP9`): The short link goes back to the user.

**Redirect (cache hit and miss)**

7. **Client** → **LB / CDN edge** (`GET /aZ3kP9`): About 99% of traffic is redirects, so this path must be very fast.
8. **LB / CDN edge** → **Redirect service** (`route`): The redirect service is stateless and scales horizontally.
9. **Redirect service** → **Redis** (`GET aZ3kP9`): Hot links are in Redis. Most requests end here in about a millisecond.
10. **Redirect service** → **Links DB** (`miss → read`): On a cache miss the service reads the database once and writes the result back to Redis with a TTL.
11. **Redirect service** → **Click events** (`click event`): The click is published asynchronously. The user does not wait for analytics.
12. **Redirect service** → **Client** (`302 Location`): A 302 makes the browser come back every time, so every click is counted.

**Analytics**

13. **Click events** → **Analytics store** (`batch insert`): A consumer reads click events in batches and writes them to a column store.
14. **Analytics store** (`GROUP BY code, day`): Dashboards query clicks per day, country and referrer without touching the redirect path.

## Small example

The heart of the design is turning a unique number into a short code.

```java
public final class Base62 {
    private static final String ALPHABET =
        "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    public static String encode(long n) {
        if (n == 0) return "0";
        StringBuilder sb = new StringBuilder();
        while (n > 0) {
            sb.append(ALPHABET.charAt((int) (n % 62)));
            n /= 62;
        }
        return sb.reverse().toString();
    }

    public static long decode(String s) {
        long n = 0;
        for (char c : s.toCharArray()) n = n * 62 + ALPHABET.indexOf(c);
        return n;
    }

    public static void main(String[] args) {
        long id = 125_000_000_000L;
        String code = encode(id);
        System.out.println(code + " -> " + decode(code));
    }
}
```

**Expected output:**

```text
2crtgcg -> 125000000000
```

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- Create a short link for a long URL, with an optional custom alias and expiry date.
- Visiting the short link redirects to the long URL.
- Show click counts per link (per day, country, referrer).

**Non-functional**
- Redirects are very fast (under 20 ms on the server) and highly available.
- Codes never collide, and private links are not guessable.
- Read-heavy: about 100 reads for every write.

### 2. Estimates

```text
New links:    100M per month  ≈ 40 writes/s   (peak ~200/s)
Redirects:    100 × writes    ≈ 4,000 reads/s (peak ~20,000/s)
Storage:      6B links in 5 years × 500 bytes ≈ 3 TB
Code length:  62^7 ≈ 3.5 trillion codes, so 7 characters is plenty
Cache:        20% of daily links get 80% of clicks → a few GB in Redis
```

### 3. API

```http
POST /api/links
Authorization: Bearer <token>
{"url": "https://example.com/very/long/path", "alias": "java-notes", "expiresAt": "2027-06-30"}

201 Created
{"code": "java-notes", "short": "https://sho.rt/java-notes"}

GET /{code}          → 302 Found, Location: https://example.com/very/long/path
GET /api/links/{code}/stats?from=2026-12-01&to=2026-12-18
DELETE /api/links/{code}
```

**301 or 302?** A 301 is cached by browsers, so repeat clicks never reach you (less load, no analytics). A 302 sends every click to you, so you can count it and disable the link later. Most shorteners use 302.

### 4. Data model

```sql
-- Key-value access by code, so a wide-column or key-value store fits well.
CREATE TABLE links (
  code        VARCHAR(16) PRIMARY KEY,
  long_url    TEXT        NOT NULL,
  owner_id    BIGINT,
  created_at  TIMESTAMP   NOT NULL,
  expires_at  TIMESTAMP,
  disabled    BOOLEAN     DEFAULT FALSE
);

-- Clicks go to an analytics store, not the main DB.
CREATE TABLE clicks (code String, ts DateTime, country String, referrer String)
ENGINE = MergeTree ORDER BY (code, ts);   -- ClickHouse
```

### 5. Generating codes: three options

| Option | How | Good | Bad |
|---|---|---|---|
| **Counter + base62** | Unique id from a range allocator or Snowflake, then base62 | No collisions, no lookups | Sequential codes are guessable, so shuffle the bits or encrypt the id |
| Hash of URL | MD5/SHA-256, take first 7 chars | Same URL gives same code | Collisions, so check and retry |
| Random 7 chars | SecureRandom | Unguessable | Must check existence on every insert |

A **range allocator** hands each app server a block of ids (for example 1,000,000 to 1,000,999) from ZooKeeper or a DB row. The server counts locally, so creating a code needs no network call.

```java
@Service
public class IdRangeAllocator {
    private final JdbcTemplate jdbc;
    private long next, end;

    public IdRangeAllocator(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    public synchronized long nextId() {
        if (next >= end) {
            // one atomic DB update reserves 1000 ids for this instance
            Long start = jdbc.queryForObject(
                "UPDATE id_ranges SET next_start = next_start + 1000 WHERE name = 'links' RETURNING next_start - 1000",
                Long.class);
            next = start; end = start + 1000;
        }
        return next++;
    }
}
```

### 6. Redirect path in Spring Boot

```java
@RestController
public class RedirectController {
    private final StringRedisTemplate redis;
    private final LinkRepository repo;
    private final KafkaTemplate<String, ClickEvent> kafka;

    @GetMapping("/{code}")
    public ResponseEntity<Void> go(@PathVariable String code, HttpServletRequest req) {
        String url = redis.opsForValue().get("link:" + code);
        if (url == null) {
            Link link = repo.findById(code)
                .filter(l -> !l.isDisabled() && !l.isExpired())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND));
            url = link.getLongUrl();
            redis.opsForValue().set("link:" + code, url, Duration.ofHours(24));
        }
        kafka.send("clicks", code, ClickEvent.from(code, req));   // async, user does not wait
        return ResponseEntity.status(HttpStatus.FOUND).location(URI.create(url)).build();
    }
}
```

### 7. Architecture

```text
client → CDN / edge (TLS, rate limit) → LB
   ├─ create service → ID range allocator → Links DB (Cassandra / DynamoDB)
   └─ redirect service → Redis (code → url) → Links DB on miss
                       → Kafka "clicks" → consumer → ClickHouse → dashboards
```

### 8. Failure modes and trade-offs

- **Redis down:** redirects fall back to the database. Size the DB for at least the peak miss rate, and use a Redis cluster with replicas.
- **Hot link** (a viral tweet): it sits in Redis and the CDN can cache the 302 for a few seconds.
- **Abuse:** rate-limit creation per user and IP, and check URLs against a malware and phishing list.
- **Expiry:** check `expires_at` on read, and run a cleanup job that deletes old rows and cache keys.
- **Custom alias clash:** insert with "if not exists" and return 409 if the alias is taken.

## Real project use

Marketing teams use short links in SMS campaigns (where every character costs money), QR codes on packaging, and WhatsApp forwards. The same pattern (id → base62 code → cached lookup) is used for invite links, referral codes and order tracking links.

## Common mistakes

- Using a 301 and then wondering why click counts are low.
- Generating random codes without a uniqueness check, so two links silently share a code.
- Writing analytics in the redirect request, which makes every redirect slow.
- Using a sequential id directly, which lets anyone walk through every private link.
- Forgetting expiry and deletion, so the cache keeps serving dead links.

## Interview corner

<details><summary>301 or 302 redirect?</summary>
302 when you need analytics, expiry or the ability to disable links, because every click reaches your server. 301 when you only care about saving load, because browsers cache it.
</details>

<details><summary>How do you make sure two links never get the same code?</summary>
Generate codes from a unique id (range allocator or Snowflake) and base62-encode it, so collisions are impossible. If you use hashing or random codes, put a unique constraint on the code column and retry on conflict.
</details>

<details><summary>How would you handle 20,000 redirects per second?</summary>
Stateless redirect servers behind a load balancer, Redis in front of the database for hot codes, a key-value store partitioned by code, and click logging pushed to Kafka so the request path stays short.
</details>

<details><summary>How do you stop people guessing private links?</summary>
Do not expose raw sequential ids. Scramble the id with a reversible bit shuffle or a small block cipher before base62, or use random codes with a uniqueness check, and optionally require login for private links.
</details>

## Quick revision

- **Shape:** read-heavy (100:1), so cache codes in Redis and keep redirects stateless.
- **Codes:** unique id + base62; 7 characters gives about 3.5 trillion codes.
- **Ids:** range allocator gives each server a block of ids, so no network call per create.
- **Redirect:** 302 keeps every click visible; 301 saves load but loses analytics.
- **Analytics:** publish click events to Kafka and aggregate in a column store.
- **Safety:** rate-limit creation, scan URLs, scramble ids so private links aren't guessable.
