FLOWS["redis/commands"] = {
  "title": "Hands-on: cache a menu and run a top restaurants board",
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
      "label": "menu:101",
      "sub": "string",
      "icon": "🔤",
      "x": 750,
      "y": 70
    },
    {
      "id": "z",
      "label": "top_restaurants",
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
          "label": "SET menu:101 '{...}' EX 600",
          "note": "Cache Biryani House's menu for 10 minutes.",
          "vars": {
            "Key": "menu:101",
            "TTL": "600"
          }
        },
        {
          "from": "redis",
          "to": "str",
          "label": "stored",
          "note": "Stored."
        },
        {
          "from": "cli",
          "to": "str",
          "label": "TTL menu:101",
          "note": "587 seconds left.",
          "vars": {
            "TTL": "587"
          }
        },
        {
          "from": "cli",
          "to": "z",
          "label": "ZINCRBY top_restaurants 1 biryani-house",
          "note": "Each order adds one point to the restaurant."
        },
        {
          "from": "cli",
          "to": "z",
          "label": "ZRANGE top_restaurants 0 9 REV WITHSCORES",
          "note": "Top 10 restaurants tonight."
        },
        {
          "from": "cli",
          "to": "info",
          "label": "INFO memory; SLOWLOG GET 10",
          "note": "Check memory use and slow commands. Use SCAN, never KEYS * in production.",
          "kind": "ok"
        }
      ]
    }
  ]
};
