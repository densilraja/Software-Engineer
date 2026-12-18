FLOWS["hld/news-feed"] = {
  "title": "Hybrid fan-out: push for normal users, pull for celebrities",
  "nodes": [
    {
      "id": "author",
      "label": "Normal user posts",
      "sub": "300 followers",
      "icon": "🧑",
      "w": 180,
      "x": 120,
      "y": 90
    },
    {
      "id": "celeb",
      "label": "Celebrity posts",
      "sub": "50M followers",
      "icon": "🌟",
      "w": 180,
      "x": 120,
      "y": 400
    },
    {
      "id": "post",
      "label": "Post service",
      "sub": "store post",
      "icon": "📝",
      "x": 400,
      "y": 250
    },
    {
      "id": "fanout",
      "label": "Fan-out workers",
      "sub": "Kafka consumers",
      "icon": "📤",
      "w": 170,
      "x": 660,
      "y": 90
    },
    {
      "id": "feeds",
      "label": "Feed cache",
      "sub": "Redis zset per user",
      "icon": "⚡",
      "w": 170,
      "x": 900,
      "y": 250
    },
    {
      "id": "reader",
      "label": "Follower opens app",
      "sub": "GET /feed",
      "icon": "📱",
      "w": 180,
      "x": 660,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Push (normal user)",
      "steps": [
        {
          "from": "author",
          "to": "post",
          "label": "create post",
          "note": "The post is stored once."
        },
        {
          "from": "post",
          "to": "fanout",
          "label": "PostCreated event",
          "note": "Async: the author's request returns immediately."
        },
        {
          "from": "fanout",
          "to": "feeds",
          "label": "ZADD into 300 follower feeds",
          "kind": "ok",
          "note": "Fan-out on write: precompute each follower's feed."
        },
        {
          "from": "reader",
          "to": "feeds",
          "label": "ZREVRANGE feed:me 0 20",
          "kind": "ok",
          "note": "Reads are a single fast cache lookup + hydration."
        }
      ]
    },
    {
      "name": "Pull (celebrity)",
      "steps": [
        {
          "from": "celeb",
          "to": "post",
          "label": "create post",
          "note": "Pushing into 50M feeds would take minutes and lots of writes."
        },
        {
          "at": "fanout",
          "label": "skip fan-out for celebrities",
          "kind": "warn",
          "note": "Above a follower threshold, posts are not pushed."
        },
        {
          "from": "reader",
          "to": "feeds",
          "label": "read precomputed feed",
          "note": "Normal users' posts are already there."
        },
        {
          "from": "reader",
          "to": "post",
          "label": "fetch recent posts of followed celebrities",
          "note": "Fan-out on read for the few heavy accounts."
        },
        {
          "at": "reader",
          "label": "merge + rank + cursor",
          "kind": "ok",
          "note": "Best of both: fast reads and bounded write cost."
        }
      ]
    }
  ]
};
