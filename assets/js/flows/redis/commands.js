FLOWS["redis/commands"] = {
  "title": "redis-cli: write, read, expire, inspect",
  "nodes": [
    {
      "id": "cli",
      "label": "redis-cli",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "6379",
      "icon": "🟥",
      "x": 400,
      "y": 250
    },
    {
      "id": "str",
      "label": "product:42",
      "sub": "string, EX 300",
      "icon": "🔤",
      "x": 750,
      "y": 70
    },
    {
      "id": "z",
      "label": "leaderboard",
      "sub": "sorted set",
      "icon": "🏆",
      "x": 750,
      "y": 220
    },
    {
      "id": "info",
      "label": "INFO / SLOWLOG",
      "sub": "--bigkeys",
      "icon": "📊",
      "w": 170,
      "x": 750,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Practice",
      "steps": [
        {
          "from": "cli",
          "to": "redis",
          "label": "SET product:42 '{…}' EX 300",
          "note": "Write with a TTL."
        },
        {
          "from": "redis",
          "to": "str",
          "label": "stored",
          "note": "Stored"
        },
        {
          "from": "cli",
          "to": "str",
          "label": "TTL product:42 → 287",
          "note": "Seconds left."
        },
        {
          "from": "cli",
          "to": "z",
          "label": "ZINCRBY leaderboard 50 bob",
          "note": "ZINCRBY leaderboard 50 bob"
        },
        {
          "from": "cli",
          "to": "z",
          "label": "ZRANGE leaderboard 0 9 REV WITHSCORES",
          "kind": "ok",
          "note": "Top 10."
        },
        {
          "from": "cli",
          "to": "info",
          "label": "INFO memory; SLOWLOG GET 10",
          "kind": "ok",
          "note": "Check memory and slow commands; use SCAN, never KEYS *."
        }
      ]
    }
  ]
};
