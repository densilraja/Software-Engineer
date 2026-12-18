FLOWS["hld/news-feed"] = {
  "title": "Publishing a post and reading the feed",
  "nodes": [
    {
      "id": "author",
      "label": "Author",
      "sub": "posts a photo",
      "icon": "🧑",
      "x": 90,
      "y": 120
    },
    {
      "id": "reader",
      "label": "Reader",
      "sub": "opens the app",
      "icon": "📱",
      "x": 90,
      "y": 400
    },
    {
      "id": "post",
      "label": "Post service",
      "sub": "writes posts",
      "icon": "📝",
      "x": 320,
      "y": 120,
      "w": 150
    },
    {
      "id": "postdb",
      "label": "Posts DB",
      "sub": "Cassandra",
      "icon": "🗄️",
      "x": 560,
      "y": 60,
      "w": 140
    },
    {
      "id": "fanout",
      "label": "Fan-out workers",
      "sub": "Kafka consumers",
      "icon": "📨",
      "x": 560,
      "y": 220,
      "w": 170
    },
    {
      "id": "graph",
      "label": "Social graph",
      "sub": "who follows whom",
      "icon": "🕸️",
      "x": 840,
      "y": 120,
      "w": 160
    },
    {
      "id": "feedcache",
      "label": "Feed cache",
      "sub": "Redis list per user",
      "icon": "⚡",
      "x": 840,
      "y": 330,
      "w": 170
    },
    {
      "id": "feed",
      "label": "Feed service",
      "sub": "GET /feed",
      "icon": "📰",
      "x": 320,
      "y": 400,
      "w": 150
    },
    {
      "id": "rank",
      "label": "Ranker",
      "sub": "scores posts",
      "icon": "🎯",
      "x": 560,
      "y": 450,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Fan-out on write",
      "steps": [
        {
          "from": "author",
          "to": "post",
          "label": "POST /posts",
          "note": "An author with 300 followers publishes a post."
        },
        {
          "from": "post",
          "to": "postdb",
          "label": "save post",
          "kind": "ok",
          "note": "The post is stored once. Feeds will hold only post ids."
        },
        {
          "from": "post",
          "to": "fanout",
          "label": "PostCreated",
          "note": "An event goes to Kafka so the author gets a fast response."
        },
        {
          "from": "fanout",
          "to": "graph",
          "label": "followers?",
          "note": "Workers fetch the follower list in pages."
        },
        {
          "from": "fanout",
          "to": "feedcache",
          "label": "LPUSH id ×300",
          "kind": "ok",
          "note": "The post id is pushed to each follower's feed list, trimmed to the latest 800 ids."
        }
      ]
    },
    {
      "name": "Read the feed",
      "steps": [
        {
          "from": "reader",
          "to": "feed",
          "label": "GET /feed",
          "note": "The reader opens the app."
        },
        {
          "from": "feed",
          "to": "feedcache",
          "label": "LRANGE 0 199",
          "kind": "ok",
          "note": "The precomputed list of post ids comes back in one call."
        },
        {
          "from": "feed",
          "to": "postdb",
          "label": "multi-get posts",
          "note": "Post bodies, counts and authors are fetched in a batch (mostly from a post cache)."
        },
        {
          "from": "feed",
          "to": "rank",
          "label": "score",
          "note": "Recent, close-friend and high-engagement posts move up."
        },
        {
          "from": "feed",
          "to": "reader",
          "label": "20 posts + cursor",
          "kind": "ok",
          "note": "The first page is returned with a cursor for the next page."
        }
      ]
    },
    {
      "name": "Celebrity post (hybrid)",
      "steps": [
        {
          "from": "author",
          "to": "post",
          "label": "post by 50M-follower star",
          "kind": "warn",
          "note": "Fanning out to 50 million lists would take minutes and waste writes on inactive users."
        },
        {
          "at": "fanout",
          "label": "skip fan-out",
          "kind": "warn",
          "note": "Accounts above a follower threshold are not fanned out."
        },
        {
          "from": "feed",
          "to": "postdb",
          "label": "pull star posts at read",
          "kind": "ok",
          "note": "At read time the feed service merges the reader's precomputed list with recent posts from the few celebrities they follow."
        }
      ]
    }
  ]
};
