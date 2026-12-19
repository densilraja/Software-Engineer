# Sliding Window Counter

> **Level:** Intermediate · A hybrid: keep fixed-window counters for the current and previous window, and estimate the rolling count by weighting the previous window by how much of it still overlaps.

## In one line

A hybrid: keep fixed-window counters for the current and previous window, and estimate the rolling count by weighting the previous window by how much of it still overlaps.

## Real-life analogy

Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every folder, they use sorted cards and answer in seconds.

## Why it exists

- **Without it:** Without **Sliding Window Counter**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** A hybrid: keep fixed-window counters for the current and previous window, and estimate the rolling count by weighting the previous window by how much of it still overlaps.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

**Allowed**

1. **Ravi's searches** → **prev window 12:00** (`GET previous minute count`): It is 21:01:15, so 75% of the previous minute still overlaps the window.
2. **Ravi's searches** → **curr window 12:01** (`GET current count`): 36 searches so far this minute.
3. **prev window 12:00** → **Estimate** (`84 x 0.75 = 63`): Assume last minute's searches were evenly spread.
4. **curr window 12:01** → **Estimate** (`+ 36 = 99`): Total estimate 99.
5. **Estimate** → **Allow** (`99 < 100, allow`): The search runs and the current counter goes to 37.

**Next request**

6. **Ravi's searches** → **Estimate** (`another search at 21:01:15`): One more.
7. **Estimate** → **429** (`63 + 37 = 100, reject`): 429. A smooth rolling limit with only two counters.

## Small example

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

**Expected output:** Runs cleanly and confirms the expected behaviour for Sliding Window Counter.

## Hands-on: more code and commands

### Formula

```
elapsed  = position inside current window (0..1)
estimate = prevCount × (1 − elapsed) + currCount
allow if estimate < limit
```
Example: limit 100/min, at 12:01:15 (25% into the window), previous window had 84, current has 36:
```
84 × 0.75 + 36 = 63 + 36 = 99   → allow (this request makes 100)
```

## Real project use

On a **login OTP or search endpoint**, this stops bots from spamming 10,000 requests a second and racking up your SMS bill.

## Common mistakes

- Skipping the basics of **Sliding Window Counter** and jumping straight into advanced tuning before measuring.
- Forgetting failure cases (null inputs, timeouts, or bad configs) when testing **Sliding Window Counter** locally.
- Copying a snippet from the internet without checking how **Sliding Window Counter** behaves under real production load.

## Interview corner

<details><summary>Walk through the sliding window counter.</summary>
Keep counts for the current and previous fixed window; estimate the rolling count as previous × remaining overlap fraction + current; allow if below the limit.
</details>

<details><summary>Explain Sliding Window Counter in simple words.</summary>
A hybrid: keep fixed-window counters for the current and previous window, and estimate the rolling count by weighting the previous window by how much of it still overlaps.
</details>

<details><summary>When would you use Sliding Window Counter in a real backend project?</summary>
On a login OTP or search endpoint, this stops bots from spamming 10,000 requests a second and racking up your SMS bill. Use it when the trade-off clearly beats a simpler approach.
</details>

## Quick revision

- **What it is:** A hybrid: keep fixed-window counters for the current and previous window, and estimate the rolling count by weighting the previous window by how much of it still overlaps.
- **Watch out:** Skipping the basics of Sliding Window Counter and jumping straight into advanced tuning before measuring.
- **In the animation:** starts with `GET prev count` and finishes at `63 + 37 = 100 → reject`.
- **Remember the analogy:** Think of it like asking a sharp librarian for 'the top 3 students in Physics from 2025': instead of reading every…
- Practice **Sliding Window Counter** once with a small snippet before moving to the next lesson.

<details><summary>Quick comparison table (extra reference)</summary>

| | Fixed window | Sliding log | Sliding counter |
|---|---|---|---|
| Memory per client | 1 counter | `limit` timestamps | 2 counters |
| Accuracy | Edge bursts (2×) | Exact | Approximate, very close |
| Cost | Lowest | Highest | Low |

</details>
