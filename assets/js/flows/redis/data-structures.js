FLOWS["redis/data-structures"] = {
  "title": "Three food app features, three Redis types",
  "nodes": [
    {
      "id": "api",
      "label": "food app backend",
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
      "label": "List jobs:sms",
      "sub": "queue",
      "icon": "📜",
      "w": 170,
      "x": 680,
      "y": 80
    },
    {
      "id": "zset",
      "label": "ZSet top_restaurants",
      "sub": "ranking",
      "icon": "🏆",
      "w": 180,
      "x": 680,
      "y": 250
    },
    {
      "id": "hash",
      "label": "Hash rider:77",
      "sub": "profile",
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
      "name": "Queue: order SMS",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "LPUSH jobs:sms {order 48213}",
          "note": "A job to send Ravi's \"order confirmed\" SMS.",
          "vars": {
            "Queue_length": "1"
          }
        },
        {
          "from": "redis",
          "to": "list",
          "label": "O(1) push",
          "note": "Fast no matter how long the list is."
        },
        {
          "from": "worker",
          "to": "list",
          "label": "BRPOP jobs:sms",
          "note": "The SMS worker waits for a job and takes it.",
          "kind": "ok",
          "vars": {
            "Queue_length": "0"
          }
        }
      ]
    },
    {
      "name": "Leaderboard: top restaurants",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "ZINCRBY top_restaurants 1 biryani-house",
          "note": "Each order adds a point.",
          "vars": {
            "Biryani_House_orders": "213"
          }
        },
        {
          "from": "redis",
          "to": "zset",
          "label": "re-sorted by score",
          "note": "The set stays sorted automatically."
        },
        {
          "from": "api",
          "to": "zset",
          "label": "ZRANGE 0 9 REV",
          "note": "\"Top 10 near you\" loads instantly.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Object: rider profile",
      "steps": [
        {
          "from": "api",
          "to": "redis",
          "label": "HSET rider:77 status on_trip",
          "note": "Update one field of rider Arjun without rewriting the whole profile.",
          "vars": {
            "rider77_status": "on_trip"
          }
        },
        {
          "from": "redis",
          "to": "hash",
          "label": "compact encoding",
          "note": "Small hashes use very little memory.",
          "kind": "ok"
        }
      ]
    }
  ]
};
