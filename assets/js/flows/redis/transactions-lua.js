FLOWS["redis/transactions-lua"] = {
  "title": "Reserve stock: WATCH retry vs one atomic Lua script",
  "nodes": [
    {
      "id": "c1",
      "label": "Client 1",
      "sub": "buy 1",
      "icon": "🧑",
      "x": 110,
      "y": 120
    },
    {
      "id": "c2",
      "label": "Client 2",
      "sub": "buy 1",
      "icon": "👩",
      "x": 110,
      "y": 380
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "stock:sku9 = 1",
      "icon": "🟥",
      "w": 160,
      "x": 480,
      "y": 250
    },
    {
      "id": "lua",
      "label": "Lua script",
      "sub": "GET → check → DECRBY",
      "icon": "📜",
      "w": 190,
      "x": 840,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "WATCH (optimistic)",
      "steps": [
        {
          "from": "c1",
          "to": "redis",
          "label": "WATCH stock; GET → 1",
          "note": "Both clients read stock = 1."
        },
        {
          "from": "c2",
          "to": "redis",
          "label": "WATCH stock; GET → 1",
          "note": "WATCH stock; GET → 1"
        },
        {
          "from": "c2",
          "to": "redis",
          "label": "MULTI DECR EXEC → [0]",
          "kind": "ok",
          "note": "Client 2 commits first."
        },
        {
          "from": "c1",
          "to": "redis",
          "label": "MULTI DECR EXEC → nil",
          "kind": "warn",
          "note": "The watched key changed, so client 1's transaction is discarded."
        },
        {
          "from": "c1",
          "to": "redis",
          "label": "retry: GET → 0 → sold out",
          "kind": "ok",
          "note": "No overselling."
        }
      ]
    },
    {
      "name": "Lua",
      "steps": [
        {
          "from": "c1",
          "to": "redis",
          "label": "EVALSHA reserve 1 stock:sku9 1",
          "note": "Send the whole read-check-write as one script."
        },
        {
          "from": "redis",
          "to": "lua",
          "label": "run atomically",
          "note": "No other command runs while the script executes."
        },
        {
          "from": "lua",
          "to": "c1",
          "label": "0 (reserved)",
          "kind": "ok",
          "note": "0 (reserved)"
        },
        {
          "from": "c2",
          "to": "lua",
          "label": "same script",
          "note": "Same script"
        },
        {
          "from": "lua",
          "to": "c2",
          "label": "-1 (sold out)",
          "kind": "ok",
          "note": "One round trip, no retries needed."
        }
      ]
    }
  ]
};
