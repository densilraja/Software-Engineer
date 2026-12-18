FLOWS["redis/cluster"] = {
  "title": "16384 hash slots, MOVED redirect and hash tags",
  "nodes": [
    {
      "id": "cli",
      "label": "Cluster client",
      "sub": "slot map cache",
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
      "name": "Routing",
      "steps": [
        {
          "at": "cli",
          "label": "CRC16(user:42) % 16384 = 12182",
          "note": "Client computes the slot.",
          "code": "slot = CRC16(key) mod 16384"
        },
        {
          "from": "cli",
          "to": "c",
          "label": "GET user:42",
          "kind": "ok",
          "note": "Its cached map says slot 12182 lives on C."
        },
        {
          "from": "cli",
          "to": "a",
          "label": "GET order:7 (stale map)",
          "note": "After a reshard the map may be outdated…"
        },
        {
          "from": "a",
          "to": "cli",
          "label": "-MOVED 8000 node B",
          "kind": "warn",
          "note": "…the node redirects."
        },
        {
          "from": "cli",
          "to": "b",
          "label": "retry on B, update map",
          "kind": "ok",
          "note": "Retry on B, update map"
        }
      ]
    },
    {
      "name": "Hash tags & failover",
      "steps": [
        {
          "from": "cli",
          "to": "b",
          "label": "MGET cart:{42}:items cart:{42}:total",
          "kind": "ok",
          "note": "Only {42} is hashed → same slot → multi-key op allowed."
        },
        {
          "at": "b",
          "label": "Node B fails",
          "kind": "err",
          "note": "Node B fails"
        },
        {
          "from": "br",
          "to": "b",
          "label": "promoted to primary",
          "kind": "ok",
          "note": "Majority of primaries agree; B's replica takes over its slots."
        }
      ]
    }
  ]
};
