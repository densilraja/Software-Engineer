# Design: News Feed

> Design a social news feed: users follow others and see a ranked list of recent posts. The core decision is **fan-out on write** (push to followers' feeds) vs **fan-out on read** (pull at request time), usually combined into a **hybrid**.

## 1. Requirements
- Post text/media; follow users; home feed with recent/ranked posts; pagination.
- 300M DAU, each opens the feed ~10×/day → ~35k feed reads/s; 5M posts/day ≈ 60 writes/s.
- Feed load < 200 ms; posts appear within seconds (eventual consistency is fine).

## 2. Fan-out on write (push)
```text
user posts → post service stores post → fan-out workers read follower list
→ prepend post id to each follower's feed cache (Redis list / sorted set)
feed read = read precomputed list of ids → hydrate posts from cache
```
Pros: very fast reads. Cons: expensive writes for users with millions of followers (**celebrity problem**), wasted work for inactive users.

## 3. Fan-out on read (pull)
```text
feed read → get followees → fetch their recent posts → merge + rank
```
Pros: cheap writes, always fresh. Cons: slow reads for users following many accounts.

## 4. Hybrid (what big platforms do)
- Push posts from normal users into followers' feeds.
- **Pull** posts from celebrities (> N followers) at read time and merge.
- Only fan out to **active** users; rebuild feeds lazily for returning users.

## 5. Components
| Component | Tech |
|---|---|
| Post store | Sharded DB / Cassandra by post id |
| Social graph | Graph store or sharded follower tables |
| Feed cache | Redis sorted set per user (post ids, score = time/rank), capped at ~800 |
| Media | S3 + CDN |
| Fan-out | Kafka topic `posts` → worker pool |
| Ranking | Feature store + ML model scoring candidates |

## 6. Ranking
Candidate generation (followees, groups, recommendations) → scoring (affinity, recency, engagement prediction) → filtering (seen, blocked) → mix (ads, diversity).

## 7. Pagination
Cursor-based (`?cursor=<last post id/score>`), not offsets: the feed changes while scrolling.

## Interview questions
<details><summary>How do you handle celebrities with 50M followers?</summary>Don't fan out their posts on write; fetch their recent posts at read time and merge with the precomputed feed.</details>
<details><summary>Why cursor pagination?</summary>New posts shift offsets, causing duplicates or skipped items; a cursor anchors to the last seen item.</details>
<details><summary>What's stored in the feed cache?</summary>Post ids (and scores), not full posts; posts are hydrated from a separate cache so edits/deletes stay consistent.</details>

## Quick recap
- Push = fast reads, heavy writes; pull = cheap writes, slow reads.
- Hybrid: push for most, pull for celebrities, skip inactive users.
- Redis feed of ids + post cache + ranking + cursor pagination.
