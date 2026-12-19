# Fixed Window Counter

> **Level:** Beginner · Split time into fixed windows (e.g.

## In one line

Split time into fixed windows (e.g.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Fixed Window Counter**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Split time into fixed windows (e.g.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Normal**

1. **phone 98xxxx** → **otp-service** (`POST /otp`): Ravi asks for a login OTP.
2. **otp-service** → **rl:98xx:21:00** (`INCR rl:98xx:21:00, 3`): One counter per phone per minute, with a 60 s TTL.
3. **rl:98xx:21:00** → **otp-service** (`3 <= 5, allow`): OTP sent.

**Edge burst**

4. **phone 98xxxx** → **rl:98xx:21:00** (`5 requests at 21:00:59`): An attacker sends 5 at the end of the minute. All allowed.
5. **phone 98xxxx** → **rl:98xx:21:01** (`5 more at 21:01:00`): New minute, new counter, all allowed again.
6. **rl:98xx:21:01** → **Allowed** (`10 OTPs in 2 seconds`): Twice the intended rate. Sliding windows fix this.

## Small example

```java
// Minimal example: Fixed Window Counter
public boolean allow(String clientId) {
    long window = Instant.now().getEpochSecond() / 60;
    String key = "rl:" + clientId + ":" + window;
    Long count = redis.opsForValue().increment(key);
    if (count != null && count == 1) redis.expire(key, Duration.ofSeconds(60));
    return count != null && count <= 100;
}
```

**Expected output:** Compiles with `javac` / runs via `mvn test` with zero errors and prints the expected value.

## Hands-on: more code and commands

### Algorithm

```
window = floor(now / 60s)
key = "rl:" + clientId + ":" + window
count = INCR key; if count == 1: EXPIRE key 60
allow if count <= limit
```

### The boundary problem

Limit 100/min:
```
12:00:59  → 100 requests (window 12:00, allowed)
12:01:00  → 100 requests (window 12:01, counter reset, allowed)
= 200 requests in ~1 second
```

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Skipping the basics of **Fixed Window Counter** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Fixed Window Counter** locally.
- Copying a snippet from the internet without checking how **Fixed Window Counter** behaves under real production load.

## Interview corner

<details><summary>What's the weakness of fixed window?</summary>
Requests clustered at the end of one window and the start of the next can reach double the limit within a short interval.
</details>

<details><summary>Explain Fixed Window Counter in simple words.</summary>
Split time into fixed windows (e.g. Think of it like this: Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and…
</details>

<details><summary>When would you use Fixed Window Counter in a real backend project?</summary>
On a login OTP or search endpoint, this stops bots from spamming 10,000 requests a second and racking up your SMS bill. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Split time into fixed windows (e.g.
- **Watch out:** Skipping the basics of Fixed Window Counter and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `GET /api` and finishes at `200 requests in 2 seconds`.
- **Remember the analogy:** Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every…
- Practice **Fixed Window Counter** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| ✅ | ❌ |
|---|---|
| Tiny state (one counter) | Burst of 2× at edges |
| One atomic Redis op | Everyone's window resets at the same moment → thundering herd |
| Easy to explain quotas ("1000 per day") | Coarse |

</details>
