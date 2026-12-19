FLOWS["hld/news-feed"] = {
  "title": "Priya posts a photo; Ravi opens his feed",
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
      "name": "Fan out on write",
      "steps": [
        {
          "from": "author",
          "to": "post",
          "label": "POST /posts",
          "note": "Priya, with 300 followers, posts a photo.",
          "vars": {
            "Post": "p-5501",
            "Feeds_updated": "0"
          }
        },
        {
          "from": "post",
          "to": "postdb",
          "label": "save post",
          "note": "Stored once. Feeds only hold post ids."
        },
        {
          "from": "post",
          "to": "fanout",
          "label": "PostCreated",
          "note": "An event goes to Kafka so Priya's app is not kept waiting."
        },
        {
          "from": "fanout",
          "to": "graph",
          "label": "followers?",
          "note": "Workers read her follower list in pages."
        },
        {
          "from": "fanout",
          "to": "feedcache",
          "label": "LPUSH p-5501 x300",
          "note": "The id is pushed to each follower's feed list.",
          "kind": "ok",
          "vars": {
            "Feeds_updated": "300"
          }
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
          "note": "Ravi opens the app.",
          "vars": {
            "Feed_items": "-"
          }
        },
        {
          "from": "feed",
          "to": "feedcache",
          "label": "LRANGE 0 199",
          "note": "His ready made list of post ids comes back in one call."
        },
        {
          "from": "feed",
          "to": "postdb",
          "label": "multi get posts",
          "note": "Bodies and counts are fetched in a batch, mostly from cache."
        },
        {
          "from": "feed",
          "to": "rank",
          "label": "score",
          "note": "Close friends and fresh posts move up. Priya's photo is near the top."
        },
        {
          "from": "feed",
          "to": "reader",
          "label": "20 posts + cursor",
          "note": "The first page loads in about 120 ms.",
          "kind": "ok",
          "vars": {
            "Feed_items": "20"
          }
        }
      ]
    },
    {
      "name": "Celebrity post (hybrid)",
      "steps": [
        {
          "from": "author",
          "to": "post",
          "label": "post by a star with 50M followers",
          "note": "Pushing to 50 million lists would take minutes.",
          "vars": {
            "Feeds_updated": "0"
          }
        },
        {
          "at": "fanout",
          "label": "skip fan out",
          "note": "Big accounts are not fanned out."
        },
        {
          "from": "feed",
          "to": "postdb",
          "label": "pull star posts when reading",
          "note": "When Ravi opens his feed, the star's recent posts are merged in at read time.",
          "kind": "ok"
        }
      ]
    }
  ]
};
