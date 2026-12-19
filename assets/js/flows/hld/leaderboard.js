FLOWS["hld/leaderboard"] = {
  "title": "Rider 77 delivers an order during the weekly contest",
  "nodes": [
    {
      "id": "rider",
      "label": "Rider app",
      "sub": "delivery done",
      "icon": "🛵",
      "x": 110,
      "y": 260
    },
    {
      "id": "kafka",
      "label": "Kafka",
      "sub": "score events",
      "icon": "📨",
      "x": 340,
      "y": 260
    },
    {
      "id": "lb",
      "label": "Leaderboard svc",
      "sub": "ZINCRBY",
      "icon": "🏆",
      "x": 570,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "sorted set",
      "icon": "⚡",
      "x": 820,
      "y": 120
    },
    {
      "id": "db",
      "label": "Score DB",
      "sub": "durable events",
      "icon": "🗄️",
      "x": 820,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Score and rank",
      "steps": [
        {
          "from": "rider",
          "to": "kafka",
          "label": "+10 points",
          "note": "Delivery #48213 completed.",
          "vars": {
            "Rider": "77",
            "Points_added": "10"
          }
        },
        {
          "from": "kafka",
          "to": "lb",
          "label": "consume",
          "note": "One event per delivery."
        },
        {
          "from": "lb",
          "to": "db",
          "label": "store event",
          "note": "Durable copy for rebuilds."
        },
        {
          "from": "lb",
          "to": "redis",
          "label": "ZINCRBY",
          "note": "Score goes 1,230 to 1,240.",
          "vars": {
            "Score": "1,240"
          }
        },
        {
          "from": "redis",
          "to": "lb",
          "label": "ZREVRANK",
          "note": "Rank among 48,213 riders.",
          "kind": "ok",
          "vars": {
            "Rank": "3rd",
            "Behind_2nd": "60 points"
          },
          "code": "ZINCRBY lb:weekly:2026-51 10 rider:77\nZREVRANK lb:weekly:2026-51 rider:77\nZREVRANGE lb:weekly:2026-51 0 99 WITHSCORES",
          "lang": "bash"
        }
      ]
    }
  ]
};
