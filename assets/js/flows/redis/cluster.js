FLOWS["redis/cluster"] = {
  "title": "Splitting the food app's 40 GB of cart and session data across 3 nodes",
  "nodes": [
    {
      "id": "cli",
      "label": "cart-service",
      "sub": "cluster client",
      "icon": "☕",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "a",
      "label": "Node A",
      "sub": "slots 0–5460",
      "icon": "🟥",
      "x": 450,
      "y": 90
    },
    {
      "id": "b",
      "label": "Node B",
      "sub": "slots 5461–10922",
      "icon": "🟥",
      "w": 170,
      "x": 450,
      "y": 250
    },
    {
      "id": "c",
      "label": "Node C",
      "sub": "slots 10923–16383",
      "icon": "🟥",
      "w": 180,
      "x": 450,
      "y": 410
    },
    {
      "id": "ar",
      "label": "A replica",
      "icon": "📋",
      "x": 800,
      "y": 90,
      "w": 130
    },
    {
      "id": "br",
      "label": "B replica",
      "icon": "📋",
      "x": 800,
      "y": 250,
      "w": 130
    },
    {
      "id": "cr",
      "label": "C replica",
      "icon": "📋",
      "x": 800,
      "y": 410,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Routing a key",
      "steps": [
        {
          "at": "cli",
          "label": "CRC16(cart:ravi) % 16384 = 12182",
          "note": "The client works out the slot for Ravi's cart key.",
          "vars": {
            "Key": "cart:ravi",
            "Slot": "12182",
            "Node": "?"
          },
          "code": "redis-cli -c CLUSTER KEYSLOT cart:ravi\nredis-cli -c GET cart:ravi",
          "lang": "bash"
        },
        {
          "from": "cli",
          "to": "c",
          "label": "GET cart:ravi",
          "note": "Its cached slot map says 12182 is on node C.",
          "vars": {
            "Node": "C"
          }
        },
        {
          "from": "cli",
          "to": "a",
          "label": "GET cart:priya (old map)",
          "note": "After the team added capacity and moved slots, the map is out of date."
        },
        {
          "from": "a",
          "to": "cli",
          "label": "MOVED 8000 node B",
          "note": "Node A says \"that slot moved to B\"."
        },
        {
          "from": "cli",
          "to": "b",
          "label": "retry on B, update map",
          "note": "The client retries and remembers the new owner.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Hash tags and failover",
      "steps": [
        {
          "from": "cli",
          "to": "b",
          "label": "MGET cart:{ravi}:items cart:{ravi}:total",
          "note": "Only the part in braces is hashed, so both keys share a slot and one command can read both.",
          "vars": {
            "Slot": "{ravi} same slot"
          }
        },
        {
          "at": "b",
          "label": "node B fails",
          "note": "Node B's machine dies.",
          "kind": "err"
        },
        {
          "from": "br",
          "to": "b",
          "label": "replica promoted",
          "note": "The other primaries agree and B's replica takes over its slots. Carts keep working.",
          "kind": "ok"
        }
      ]
    }
  ]
};
