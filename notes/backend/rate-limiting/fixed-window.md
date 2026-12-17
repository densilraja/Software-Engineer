# Fixed Window Counter

> Split time into fixed windows (e.g. each minute) and keep a **counter per client per window**. Allow while `count ≤ limit`. Easiest to build — one `INCR` in Redis — but allows up to **2× the limit** around window boundaries.

## Algorithm
```
window = floor(now / 60s)
key = "rl:" + clientId + ":" + window
count = INCR key; if count == 1: EXPIRE key 60
allow if count <= limit
```

## Redis + Spring example
```java
public boolean allow(String clientId) {
    long window = Instant.now().getEpochSecond() / 60;
    String key = "rl:" + clientId + ":" + window;
    Long count = redis.opsForValue().increment(key);
    if (count != null && count == 1) redis.expire(key, Duration.ofSeconds(60));
    return count != null && count <= 100;
}
```
(Run INCR + EXPIRE in a Lua script or MULTI so a crash between them can't leave a key without TTL.)

## The boundary problem
Limit 100/min:
```
12:00:59  → 100 requests (window 12:00, allowed)
12:01:00  → 100 requests (window 12:01, counter reset, allowed)
= 200 requests in ~1 second
```

## Pros / cons
| ✅ | ❌ |
|---|---|
| Tiny state (one counter) | Burst of 2× at edges |
| One atomic Redis op | Everyone's window resets at the same moment → thundering herd |
| Easy to explain quotas ("1000 per day") | Coarse |

Good enough for **daily/monthly quotas** and low-stakes limits.

## Interview questions
<details><summary>What's the weakness of fixed window?</summary>Requests clustered at the end of one window and the start of the next can reach double the limit within a short interval.</details>

## Quick recap
One counter per window with TTL. Simple and cheap, but edges allow 2× bursts.
