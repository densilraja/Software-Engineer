FLOWS["hld/flash-sale"] = {
  "title": "1,000 phones at 12:00 sharp",
  "nodes": [
    {
      "id": "u",
      "label": "Buyers",
      "sub": "200,000",
      "icon": "👥",
      "x": 110,
      "y": 260
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "rate limit, bots",
      "icon": "🛡️",
      "x": 320,
      "y": 260
    },
    {
      "id": "sale",
      "label": "Sale service",
      "sub": "reserve",
      "icon": "🛒",
      "x": 530,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "Lua DECR",
      "icon": "⚡",
      "x": 530,
      "y": 70
    },
    {
      "id": "kafka",
      "label": "Kafka",
      "sub": "reservations",
      "icon": "📨",
      "x": 760,
      "y": 260
    },
    {
      "id": "ord",
      "label": "Order service",
      "sub": "PENDING_PAYMENT",
      "icon": "🧾",
      "x": 760,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Sale",
      "steps": [
        {
          "from": "u",
          "to": "gw",
          "label": "12:00:00",
          "note": "200,000 requests in the first second.",
          "vars": {
            "Requests": "200,000",
            "Stock": "1,000"
          }
        },
        {
          "from": "gw",
          "to": "sale",
          "label": "allowed",
          "note": "Bots and repeat clicks dropped.",
          "vars": {
            "Admitted": "60,000"
          }
        },
        {
          "from": "sale",
          "to": "redis",
          "label": "Ravi: DECR",
          "note": "Atomic Lua script, one per user.",
          "vars": {
            "Stock": "12",
            "Ravi": "reserved"
          }
        },
        {
          "from": "sale",
          "to": "kafka",
          "label": "ReserveSucceeded",
          "note": "The order is created asynchronously."
        },
        {
          "from": "kafka",
          "to": "ord",
          "label": "10 min hold",
          "note": "Ravi pays in 2 minutes; order confirmed.",
          "kind": "ok",
          "vars": {
            "Ravi_order": "CONFIRMED"
          }
        },
        {
          "from": "sale",
          "to": "redis",
          "label": "Priya: DECR",
          "note": "Stock would go below zero, so it is rolled back.",
          "kind": "warn",
          "vars": {
            "Stock": "0",
            "Priya": "sold out in 30 ms"
          },
          "code": "local left = redis.call('DECR', KEYS[1])\nif left < 0 then redis.call('INCR', KEYS[1]) return -1 end\nreturn left",
          "lang": "lua"
        }
      ]
    }
  ]
};
