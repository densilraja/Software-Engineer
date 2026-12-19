# Design: Real-time Leaderboard

> **Level:** Intermediate · Show the top 100 and your own rank instantly, while scores change every second.

## In one line

Keep scores in a Redis sorted set (ZINCRBY on every score event, ZREVRANGE for the top N, ZREVRANK for a player's rank), persist score events to a database for durability, and shard or bucket when one set gets too large.

## Real-life analogy

A cricket points table on a big screen that updates after every ball, and anyone can ask "where is my team?" and get an answer at once.

## Why it exists

Sorting millions of rows in SQL on every request is slow. Sorted sets keep members ordered on insert in O(log n).

## How it works

- Score events (quiz answered, order delivered by a rider, game won) go through Kafka to a leaderboard service.
- The service does `ZINCRBY lb:weekly:2026-51 10 rider:77`.
- Top 100: `ZREVRANGE lb:weekly:2026-51 0 99 WITHSCORES`, cached for 1 second.
- My rank: `ZREVRANK` plus `ZSCORE`.
- Periods: one key per day/week; old keys expire.
- Durability: events stored in the DB; the sorted set can be rebuilt.
- Very large boards: shard by region, or keep a top-K set plus approximate ranks via score buckets.

## Small example

Rider contest for the week: rider 77 completes a delivery (+10 points). ZINCRBY makes 1,240 points; ZREVRANK says rank 3 of 48,213 riders; the app shows "3rd, 60 points behind 2nd".

## Hands-on: more code and commands

```bash
redis-cli ZINCRBY lb:weekly:2026-51 10 rider:77
redis-cli ZREVRANGE lb:weekly:2026-51 0 2 WITHSCORES
redis-cli ZREVRANK lb:weekly:2026-51 rider:77
redis-cli EXPIRE lb:weekly:2026-51 1209600
```

```java
redis.opsForZSet().incrementScore(key, "rider:" + riderId, points);
Long rank = redis.opsForZSet().reverseRank(key, "rider:" + riderId);
Set<ZSetOperations.TypedTuple<String>> top = redis.opsForZSet().reverseRangeWithScores(key, 0, 99);
```

## Real project use

- Rider and seller incentive contests, gaming, quiz apps, sales team dashboards.

## Common mistakes

- ORDER BY score LIMIT 100 on a hot table for every request.
- One key forever, growing without bounds.
- Treating Redis as the only copy of the scores.

## Interview corner

<details><summary>Why a sorted set?</summary>

It keeps members ordered by score with O(log n) updates and O(log n + k) range reads, so both top N and a single rank are fast.
</details>

<details><summary>How do you handle ties?</summary>

Redis orders equal scores lexicographically by member. For "first to reach" ties, encode time into the score (score × 1e10 + (MAX_TS minus timestamp)).
</details>

## Quick revision

- ZINCRBY, ZREVRANGE, ZREVRANK.
- Key per period with expiry; events persisted for rebuild.
- Shard or bucket for very large boards.
