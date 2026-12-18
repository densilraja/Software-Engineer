FLOWS["redis/data-structures"] = {
  "title": "Picking the right structure: queue, leaderboard, object",
  "nodes": [
    {
      "id": "api",
      "label": "App",
      "sub": "Lettuce client",
      "icon": "☕",
      "x": 110,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "single-threaded",
      "icon": "🟥",
      "x": 360,
      "y": 250
    },
    {
      "id": "list",
      "label": "List jobs:email",
      "sub": "LPUSH / BRPOP",
      "icon": "📜",
      "w": 170,
      "x": 680,
      "y": 80
    },
    {
      "id": "zset",
      "label": "ZSet leaderboard",
      "sub": "score-ordered",
      "icon": "🏆",
      "w": 180,
      "x": 680,
      "y": 250
    },
    {
      "id": "hash",
      "label": "Hash user:42",
      "sub": "field → value",
      "icon": "🗂️",
      "w": 170,
      "x": 680,
      "y": 420
    },
    {
      "id": "worker",
      "label": "Worker",
      "sub": "blocks on BRPOP",
      "icon": "👷",
      "x": 900,
      "y": 80,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Queue",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "LPUSH jobs:email {…}",
          "note": "Producer pushes a job to the head of the list."
        },
        {
          "from": "redis",
          "to": "list",
          "label": "O(1) push",
          "note": "O(1) push"
        },
        {
          "from": "worker",
          "to": "list",
          "label": "BRPOP jobs:email 0",
          "kind": "ok",
          "note": "A worker blocks until a job is available, then pops from the tail → FIFO."
        }
      ]
    },
    {
      "name": "Leaderboard",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "ZINCRBY leaderboard 50 bob",
          "note": "Add points in O(log n)."
        },
        {
          "from": "redis",
          "to": "zset",
          "label": "re-ordered by score",
          "note": "The skip list keeps members sorted."
        },
        {
          "from": "api",
          "to": "zset",
          "label": "ZRANGE 0 9 REV WITHSCORES",
          "kind": "ok",
          "note": "Top 10 instantly; ZREVRANK gives a user's rank."
        }
      ]
    },
    {
      "name": "Object",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "HSET user:42 city Pune",
          "note": "Update a single field without rewriting the whole object."
        },
        {
          "from": "redis",
          "to": "hash",
          "label": "compact listpack",
          "kind": "ok",
          "note": "Small hashes use a memory-efficient encoding."
        }
      ]
    }
  ]
};
