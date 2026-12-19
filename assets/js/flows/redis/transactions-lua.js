FLOWS["redis/transactions-lua"] = {
  "title": "The last portion of Mutton Biryani, two buyers",
  "nodes": [
    {
      "id": "c1",
      "label": "Meera",
      "sub": "order pod 1",
      "icon": "🧑",
      "x": 110,
      "y": 120
    },
    {
      "id": "c2",
      "label": "Kiran",
      "sub": "order pod 2",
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
          "label": "WATCH stock:mutton; GET 1",
          "note": "Both read: 1 portion left.",
          "vars": {
            "stock_mutton": "1"
          }
        },
        {
          "from": "c2",
          "to": "redis",
          "label": "WATCH; GET 1",
          "note": "Kiran's request reads the same."
        },
        {
          "from": "c2",
          "to": "redis",
          "label": "MULTI DECR EXEC, [0]",
          "note": "Kiran's transaction commits first.",
          "vars": {
            "stock_mutton": "0"
          }
        },
        {
          "from": "c1",
          "to": "redis",
          "label": "MULTI DECR EXEC, nil",
          "note": "The watched key changed, so Meera's transaction is thrown away.",
          "kind": "warn"
        },
        {
          "from": "c1",
          "to": "redis",
          "label": "retry: GET 0, sold out",
          "note": "Meera sees \"sold out\". Nobody is sold a portion that does not exist.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Lua (one atomic step)",
      "steps": [
        {
          "from": "c1",
          "to": "redis",
          "label": "EVALSHA reserve stock:mutton",
          "note": "Send check and decrement as one script.",
          "vars": {
            "stock_mutton": "1"
          }
        },
        {
          "from": "redis",
          "to": "lua",
          "label": "run atomically",
          "note": "Nothing else runs while the script runs."
        },
        {
          "from": "lua",
          "to": "c1",
          "label": "0 = reserved",
          "note": "Meera gets it.",
          "vars": {
            "stock_mutton": "0"
          }
        },
        {
          "from": "c2",
          "to": "lua",
          "label": "same script",
          "note": "Kiran's request runs next."
        },
        {
          "from": "lua",
          "to": "c2",
          "label": "-1 = sold out",
          "note": "One round trip, no retries.",
          "kind": "ok"
        }
      ]
    }
  ]
};
