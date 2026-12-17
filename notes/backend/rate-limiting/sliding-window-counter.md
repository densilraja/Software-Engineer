# Sliding Window Counter

> A hybrid: keep fixed-window counters for the **current** and **previous** window, and estimate the rolling count by **weighting** the previous window by how much of it still overlaps. Nearly as accurate as the log, as cheap as fixed windows. Used by Cloudflare and many gateways.

## Formula
```
elapsed  = position inside current window (0..1)
estimate = prevCount × (1 − elapsed) + currCount
allow if estimate < limit
```
Example: limit 100/min, at 12:01:15 (25% into the window), previous window had 84, current has 36:
```
84 × 0.75 + 36 = 63 + 36 = 99   → allow (this request makes 100)
```

## Redis implementation sketch
```lua
-- KEYS[1]=curr key, KEYS[2]=prev key; ARGV: limit, elapsed_fraction, window_s
local prev = tonumber(redis.call('GET', KEYS[2]) or '0')
local curr = tonumber(redis.call('GET', KEYS[1]) or '0')
if prev * (1 - tonumber(ARGV[2])) + curr < tonumber(ARGV[1]) then
  redis.call('INCR', KEYS[1])
  redis.call('EXPIRE', KEYS[1], ARGV[3] * 2)
  return 1
end
return 0
```

## Accuracy
Assumes requests in the previous window were evenly spread. Cloudflare measured ~0.003% of requests wrongly allowed/limited — good enough almost everywhere.

## Comparison of window algorithms
| | Fixed window | Sliding log | Sliding counter |
|---|---|---|---|
| Memory per client | 1 counter | `limit` timestamps | 2 counters |
| Accuracy | Edge bursts (2×) | Exact | Approximate, very close |
| Cost | Lowest | Highest | Low |

## Interview questions
<details><summary>Walk through the sliding window counter.</summary>Keep counts for the current and previous fixed window; estimate the rolling count as previous × remaining overlap fraction + current; allow if below the limit.</details>

## Quick recap
Two counters + weighted overlap = smooth rolling limit at fixed-window cost. A great default for APIs.
