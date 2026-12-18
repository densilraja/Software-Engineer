# Sliding Window Log

> **Level:** Intermediate · Keep a log of timestamps of each client's recent requests.

## In one line

Keep a log of timestamps of each client's recent requests.

## Real-life analogy

Think of it like a CCTV camera and bell in a jewellery shop. The bell rings the moment a door is forced, and the recording shows exactly what happened.

## Why it exists

- **Without it:** Without **Sliding Window Log**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Keep a log of timestamps of each client's recent requests.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Client** → **Lua script** (`request at 11s`): Request at 11s
2. **Lua script** → **ZSET rl:log:K** (`ZREMRANGEBYSCORE < 1s`): Remove timestamps older than the 10 s window (none here).
3. **Lua script** → **ZSET rl:log:K** (`ZCARD → 3`): Count requests in the rolling window.
4. **Lua script** → **429** (`3 ≥ 3 → reject`): Exact: no window-edge loophole.
5. **Client** → **Lua script** (`request at 13s`): Request at 13s
6. **Lua script** → **ZSET rl:log:K** (`trim < 3s → drop t=2s`): The oldest timestamp leaves the window.

## Small example

```lua
-- KEYS[1]=rl:log:client  ARGV: now_ms, window_ms, limit, request_id
redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1] - ARGV[2])
local count = redis.call('ZCARD', KEYS[1])
if count < tonumber(ARGV[3]) then
  redis.call('ZADD', KEYS[1], ARGV[1], ARGV[4])
  redis.call('PEXPIRE', KEYS[1], ARGV[2])
  return 1
end
return 0
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Sliding Window Log.

## Hands-on: more code and commands

### Algorithm

```
remove timestamps < now - window
if count < limit: append now; allow
else: reject
```

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Rejected requests: some implementations still log them (stricter "you must slow down"); usually you don't.
- Skipping the basics of **Sliding Window Log** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Sliding Window Log** locally.

## Interview corner

<details><summary>Why not always use the sliding log?</summary>
It stores every request timestamp, so memory and CPU scale with the limit and number of clients; the sliding window counter gives near-identical accuracy with two counters.
</details>

<details><summary>Explain Sliding Window Log in simple words.</summary>
Keep a log of timestamps of each client's recent requests. Think of it like this: Think of it like a CCTV camera and bell in a jewellery shop.
</details>

<details><summary>When would you use Sliding Window Log in a real backend project?</summary>
On a login OTP or search endpoint, this stops bots from spamming 10,000 requests a second and racking up your SMS bill. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** Keep a log of timestamps of each client's recent requests.
- Memory: up to `limit` entries per client (100/min → 100 timestamps; 10,000/hour → 10,000).
- Time: O(log n) per request.
- Rejected requests: some implementations still log them (stricter "you must slow down"); usually you don't.
- **Watch out:** Rejected requests: some implementations still log them (stricter "you must slow down"); usually you don't.

<details><summary>Quick comparison table (extra reference)</summary>

| ✅ | ❌ |
|---|---|
| Exact rolling window | Memory heavy for big limits / many clients |
| No edge bursts | More Redis work per request |

</details>
