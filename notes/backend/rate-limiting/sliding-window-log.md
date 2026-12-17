# Sliding Window Log

> Keep a **log of timestamps** of each client's recent requests. On a new request, drop timestamps older than the window, count the rest, and allow if under the limit. **Exact** — no boundary bursts — but memory grows with the limit.

## Algorithm
```
remove timestamps < now - window
if count < limit: append now; allow
else: reject
```

## Redis sorted set implementation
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
Score = timestamp, member = unique request id. Lua makes the check-and-add atomic.

## Cost
- Memory: up to `limit` entries per client (100/min → 100 timestamps; 10,000/hour → 10,000).
- Time: O(log n) per request.
- Rejected requests: some implementations still log them (stricter "you must slow down"); usually you don't.

## Pros / cons
| ✅ | ❌ |
|---|---|
| Exact rolling window | Memory heavy for big limits / many clients |
| No edge bursts | More Redis work per request |

## Interview questions
<details><summary>Why not always use the sliding log?</summary>It stores every request timestamp, so memory and CPU scale with the limit and number of clients; the sliding window counter gives near-identical accuracy with two counters.</details>

## Quick recap
Sorted set of timestamps per client; trim, count, add. Exact, but expensive at scale.
