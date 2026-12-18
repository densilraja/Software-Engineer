# Design: News Feed

> **Level:** Advanced · A full design of a social news feed like Instagram or LinkedIn: fan-out on write vs read, the celebrity problem, ranking, storage and pagination.

## In one line

A news feed collects recent posts from the people you follow, ranks them and shows them to you in pages, in under a few hundred milliseconds.

## Real-life analogy

A newspaper delivery boy. For most houses he drops the paper at the door before they wake up (fan-out on write). For one huge apartment block with 10,000 flats he doesn't knock on every door; he leaves a stack in the lobby and residents pick it up when they come down (fan-out on read for celebrities).

## Why it exists

- **Without it:** opening the app runs a giant query "posts from everyone I follow, ordered by time" across many shards, which gets slower as people follow more accounts.
- **With it:** each user's feed is mostly precomputed, so opening the app is one cache read plus a batch fetch.
- **Why interviewers love it:** it forces the push vs pull trade-off, the celebrity edge case, ranking and cursor pagination.

## How it works

Each numbered step below matches one move in the animation above.

**Fan-out on write**

1. **Author** → **Post service** (`POST /posts`): An author with 300 followers publishes a post.
2. **Post service** → **Posts DB** (`save post`): The post is stored once. Feeds will hold only post ids.
3. **Post service** → **Fan-out workers** (`PostCreated`): An event goes to Kafka so the author gets a fast response.
4. **Fan-out workers** → **Social graph** (`followers?`): Workers fetch the follower list in pages.
5. **Fan-out workers** → **Feed cache** (`LPUSH id ×300`): The post id is pushed to each follower's feed list, trimmed to the latest 800 ids.

**Read the feed**

6. **Reader** → **Feed service** (`GET /feed`): The reader opens the app.
7. **Feed service** → **Feed cache** (`LRANGE 0 199`): The precomputed list of post ids comes back in one call.
8. **Feed service** → **Posts DB** (`multi-get posts`): Post bodies, counts and authors are fetched in a batch (mostly from a post cache).
9. **Feed service** → **Ranker** (`score`): Recent, close-friend and high-engagement posts move up.
10. **Feed service** → **Reader** (`20 posts + cursor`): The first page is returned with a cursor for the next page.

**Celebrity post (hybrid)**

11. **Author** → **Post service** (`post by 50M-follower star`): Fanning out to 50 million lists would take minutes and waste writes on inactive users.
12. **Fan-out workers** (`skip fan-out`): Accounts above a follower threshold are not fanned out.
13. **Feed service** → **Posts DB** (`pull star posts at read`): At read time the feed service merges the reader's precomputed list with recent posts from the few celebrities they follow.

## Small example

A feed cache in Redis: push post ids into each follower's list and trim it.

```bash
# fan-out: post 9001 by alice goes to her followers' feeds
redis-cli LPUSH feed:bob   9001
redis-cli LPUSH feed:carol 9001
redis-cli LTRIM feed:bob 0 799        # keep only the newest 800 ids
redis-cli LRANGE feed:bob 0 4         # bob opens the app
```

**Expected output:**

```text
1) "9001"
2) "8975"
3) "8960"
4) "8811"
5) "8790"
```

## Hands-on: more code and commands

### 1. Requirements

**Functional**
- Users create posts (text, photos, video).
- Users follow other users.
- The home feed shows posts from followed accounts, newest or most relevant first, with infinite scroll.

**Non-functional**
- Feed loads in under 300 ms at p99.
- New posts appear in followers' feeds within a few seconds (eventual consistency is fine).
- Very read-heavy: people scroll far more than they post.

### 2. Estimates

```text
DAU: 300M, each opens the feed 10 times/day → 3B feed reads/day ≈ 35k reads/s (peak ~100k/s)
Posts: 300M × 0.5 per day = 150M posts/day ≈ 1,700 posts/s
Average followers: 300 → 1,700 × 300 ≈ 500k feed inserts/s with fan-out on write
Feed cache: 300M users × 800 ids × 8 bytes ≈ 2 TB (Redis cluster, only active users)
```

### 3. API

```http
POST /api/posts                     {"text": "...", "mediaIds": ["m1"]}
POST /api/users/{id}/follow
GET  /api/feed?limit=20&cursor=eyJ0cyI6...   → {"posts": [...], "nextCursor": "..."}
```

Use **cursor pagination** (last seen score or post id), not `OFFSET`, because new posts arrive at the top while the user scrolls and offsets would show duplicates.

### 4. Data model

```text
posts      (post_id PK, author_id, text, media, created_at)          Cassandra, partition by post_id
user_posts (author_id, created_at DESC, post_id)                     for "my posts" and pull model
follows    (follower_id, followee_id) + reverse index                graph store or sharded SQL
feed:{userId}  Redis list or sorted set of post ids                  only for recently active users
post counts    likes, comments in a separate counter service
```

### 5. Fan-out on write vs read

| | Fan-out on write (push) | Fan-out on read (pull) |
|---|---|---|
| When work happens | when the post is created | when the feed is opened |
| Feed read | one cache lookup, very fast | query every followee, slow |
| Cost | many writes, wasted on inactive users | heavy reads |
| Best for | normal users | celebrities with millions of followers |

**Hybrid (what real systems do):** push for normal accounts, pull for accounts above a follower threshold (say 1M), and merge both at read time. Also skip fan-out to users who haven't opened the app in 30 days and build their feed on demand when they return.

### 6. Fan-out worker

```java
@KafkaListener(topics = "post-created", groupId = "fanout")
public void onPost(PostCreated e) {
    if (e.authorFollowerCount() > CELEBRITY_THRESHOLD) return;   // pulled at read time
    String cursor = null;
    do {
        Page<Long> page = graph.followersOf(e.authorId(), cursor, 1000);
        redis.executePipelined((RedisCallback<?>) conn -> {
            for (Long follower : page.items()) {
                if (!activity.isActive(follower)) continue;
                byte[] key = ("feed:" + follower).getBytes();
                conn.listCommands().lPush(key, String.valueOf(e.postId()).getBytes());
                conn.listCommands().lTrim(key, 0, 799);
            }
            return null;
        });
        cursor = page.next();
    } while (cursor != null);
}
```

### 7. Read path with merge

```java
public FeedPage feed(long userId, String cursor) {
    List<Long> pushed = feedCache.range(userId, cursor, 200);
    List<Long> pulled = celebrityPosts.recentFrom(graph.celebritiesFollowedBy(userId), cursor);
    List<Post> posts = postStore.multiGet(union(pushed, pulled));   // mostly from post cache
    List<Post> ranked = ranker.rank(userId, posts);                 // recency + affinity + engagement
    return FeedPage.of(ranked.subList(0, Math.min(20, ranked.size())));
}
```

### 8. Ranking

- Start with reverse-chronological; it is simple and predictable.
- Then score = recency decay × affinity (how often you interact with the author) × engagement (likes, comments) × content type weight.
- Real systems use an ML model on a few hundred candidates, run in a separate ranking service so it can change without touching storage.

### 9. Failure modes and trade-offs

- **Fan-out lag** during a spike: Kafka absorbs it; feeds are a few seconds late, which is acceptable.
- **Deleted post:** remove from the post store; feeds hold only ids, so hydration skips missing posts.
- **Unfollow:** don't rewrite the feed; filter at read time by the current follow list.
- **Redis node lost:** rebuild that user's feed on demand from `user_posts` of followees (pull path).

## Real project use

LinkedIn, Instagram and X all use a hybrid push/pull model. The same idea appears in smaller products too: activity feeds in project tools, notification inboxes and "recent orders" timelines.

## Common mistakes

- Picking only push or only pull and not discussing the celebrity case.
- Storing whole posts in every feed instead of only ids, which multiplies storage and makes edits hard.
- Using `OFFSET` pagination on a feed that changes every second.
- Fanning out to millions of inactive users.
- Doing ranking inside the database query.

## Interview corner

<details><summary>Fan-out on write or on read?</summary>
On write for normal users because reads are far more frequent and must be fast. On read for celebrities, because pushing one post into tens of millions of feeds is slow and wasteful. Merge the two at read time.
</details>

<details><summary>How do you paginate a feed that keeps changing?</summary>
Cursor pagination: return the score or id of the last item and ask for items older than it next time. Offsets shift as new posts arrive and cause duplicates or gaps.
</details>

<details><summary>What do you store in the feed cache?</summary>
Only post ids (and maybe a score), trimmed to the newest few hundred. Post content lives once in the post store and is fetched in a batch.
</details>

<details><summary>How does an unfollow or a deleted post show up?</summary>
Filter at read time: skip posts whose author you no longer follow, and skip ids that no longer exist when hydrating. Rewriting feeds is not worth the cost.
</details>

## Quick revision

- **Push model:** fan-out on write gives fast reads but many writes.
- **Pull model:** fan-out on read is cheap to write but slow to read.
- **Hybrid:** push for normal users, pull for celebrities, merge at read time.
- **Feed cache:** Redis list or sorted set of post ids per active user, trimmed to about 800.
- **Pagination:** cursor based, never OFFSET.
- **Ranking:** recency, affinity and engagement, in a separate ranking service.
