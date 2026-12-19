# Design: Search Autocomplete (Typeahead)

> **Level:** Advanced · Type "bir" and see "biryani", "biryani near me", "birthday cake" before you finish the word.

## In one line

Precompute the top K suggestions for every prefix from search logs, keep them in an in-memory trie or a prefix-to-list map (Redis), and serve each keystroke from memory in a few milliseconds.

## Real-life analogy

A waiter who has worked at the restaurant for years: you say "chick" and they already know you mean chicken biryani, because that is what most people order.

## Why it exists

Suggestions must appear while the user types (under about 100 ms end to end), at very high QPS (every keystroke is a request). Querying the main search engine for each letter is too slow and too costly.

## How it works

Requirements: top 5 suggestions by popularity, per city; 10M DAU × 20 keystrokes = 200M requests a day, about 2,300 per second average, 10,000+ at peak.

Two paths:

- Data path (offline, every 15 minutes to 1 hour): search logs go to Kafka, a stream or batch job counts queries per city with time decay, and builds `prefix -> top 5` lists. Results are written to Redis (or packed into trie snapshots) with a version.
- Query path (online): the app debounces keystrokes (about 150 ms), calls `GET /suggest?q=bir&city=blr`, the service reads `sug:blr:bir` from Redis or its local trie, and returns 5 strings. A CDN or browser cache keeps the most common prefixes.

Trie: each node stores the top K for its prefix, so lookup is O(length of prefix), no subtree walk. Limit prefix length to about 20 characters.

Freshness: trending terms ("biryani festival") can be boosted by a small real-time counter merged at read time.

## Small example

Ravi types b, bi, bir. With debounce only "bir" is sent. Redis key `sug:blr:bir` returns ["biryani", "biryani near me", "birthday cake", "biryani family pack", "bir chicken roll"] in 2 ms.

## Hands-on: more code and commands

```java
class TrieNode {
    Map<Character, TrieNode> next = new HashMap<>();
    List<String> top = new ArrayList<>();          // precomputed top 5
}
List<String> suggest(TrieNode root, String prefix) {
    TrieNode n = root;
    for (char c : prefix.toLowerCase().toCharArray()) {
        n = n.next.get(c);
        if (n == null) return List.of();
    }
    return n.top;
}
```

```bash
# Redis layout written by the batch job
redis-cli ZADD sug:blr:bir 98213 "biryani" 41200 "biryani near me" 30110 "birthday cake"
redis-cli ZREVRANGE sug:blr:bir 0 4
```

## Real project use

- Food apps, e-commerce search boxes, maps place search.
- The same top-K-per-prefix idea is used for hashtags and usernames.

## Common mistakes

- Querying the full-text index on every keystroke.
- No debounce in the client.
- Rebuilding the whole trie in place while serving (use versioned snapshots and swap).
- Ignoring offensive-term filtering.

## Interview corner

<details><summary>Why store top K at every trie node?</summary>

So a lookup is just walking the prefix. Without it you would traverse the whole subtree and sort on every keystroke.
</details>

<details><summary>How do you keep suggestions fresh?</summary>

Rebuild offline every few minutes from logs with time decay, and merge a small real-time trending counter at read time.
</details>

## Quick revision

- Offline: logs, counts with decay, prefix to top K.
- Online: debounce, Redis or in-memory trie, CDN for hot prefixes.
- Versioned snapshots, prefix length limit, filtering.
