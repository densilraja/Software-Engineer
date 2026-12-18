# Design: News Feed

> **Level:** Advanced · Design a social news feed: users follow others and see a ranked list of recent posts.

## In one line

Design a social news feed: users follow others and see a ranked list of recent posts.

## Real-life analogy

Think of HLD like planning a metro network for a growing city: start with one line, then add stations, express tracks, and extra trains as crowds grow.

## Why it exists

- **Without it:** Without **Design: News Feed**, teams run into slow queries, messy duplicate code, or avoidable outages as the app grows.
- **With it:** Design a social news feed: users follow others and see a ranked list of recent posts.

## How it works

Follow along with the animation above: each numbered step matches one move in the diagram:

1. **Normal user posts** → **Post service** (`create post`): The post is stored once.
2. **Post service** → **Fan-out workers** (`PostCreated event`): Async: the author's request returns immediately.
3. **Fan-out workers** → **Feed cache** (`ZADD into 300 follower feeds`): Fan-out on write: precompute each follower's feed.
4. **Follower opens app** → **Feed cache** (`ZREVRANGE feed:me 0 20`): Reads are a single fast cache lookup + hydration.
5. **Celebrity posts** → **Post service** (`create post`): Pushing into 50M feeds would take minutes and lots of writes.
6. **Fan-out workers** (`skip fan-out for celebrities`): Above a follower threshold, posts are not pushed.

## Small example

```text
user posts → post service stores post → fan-out workers read follower list
→ prepend post id to each follower's feed cache (Redis list / sorted set)
feed read = read precomputed list of ids → hydrate posts from cache
```

**Expected output:** Runs cleanly and confirms the expected behaviour for Design: News Feed.

## Hands-on: more code and commands

### 3. Fan-out on read (pull)

```text
feed read → get followees → fetch their recent posts → merge + rank
```
Pros: cheap writes, always fresh. Cons: slow reads for users following many accounts.

## Real project use

During a **Big Billion Day or IPL flash sale**, this is how your backend stays fast instead of crashing under 10× traffic.

## Common mistakes

- Push = fast reads, heavy writes; pull = cheap writes, slow reads.
- Hybrid: push for most, pull for celebrities, skip inactive users.
- Skipping the basics of **Design: News Feed** and jumping straight into advanced tuning before measuring.

## Interview corner

<details><summary>How do you handle celebrities with 50M followers?</summary>
Don't fan out their posts on write; fetch their recent posts at read time and merge with the precomputed feed.
</details>

<details><summary>Why cursor pagination?</summary>
New posts shift offsets, causing duplicates or skipped items; a cursor anchors to the last seen item.
</details>

<details><summary>What's stored in the feed cache?</summary>
Post ids (and scores), not full posts; posts are hydrated from a separate cache so edits/deletes stay consistent.
</details>

## Quick revision

- **What it is:** Design a social news feed: users follow others and see a ranked list of recent posts.
- Push = fast reads, heavy writes; pull = cheap writes, slow reads.
- Hybrid: push for most, pull for celebrities, skip inactive users.
- Redis feed of ids + post cache + ranking + cursor pagination.
- Post text/media; follow users; home feed with recent/ranked posts; pagination.

<details><summary>Quick comparison table (extra reference)</summary>

| Component | Tech |
|---|---|
| Post store | Sharded DB / Cassandra by post id |
| Social graph | Graph store or sharded follower tables |
| Feed cache | Redis sorted set per user (post ids, score = time/rank), capped at ~800 |
| Media | S3 + CDN |
| Fan-out | Kafka topic `posts` → worker pool |
| Ranking | Feature store + ML model scoring candidates |

</details>
