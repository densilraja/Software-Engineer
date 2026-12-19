FLOWS["lld-problems/lru-cache"] = {
  "title": "LRU cache: hash map plus doubly linked list",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "get / put",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 250
    },
    {
      "id": "map",
      "label": "HashMap",
      "sub": "key → node",
      "icon": "🗺️",
      "x": 360,
      "y": 250,
      "w": 140
    },
    {
      "id": "head",
      "label": "Head (most recent)",
      "sub": "",
      "icon": "⬅️",
      "x": 650,
      "y": 90,
      "w": 190
    },
    {
      "id": "mid",
      "label": "Node B",
      "sub": "middle",
      "icon": "🔗",
      "x": 650,
      "y": 250,
      "w": 130
    },
    {
      "id": "tail",
      "label": "Tail (least recent)",
      "sub": "evict here",
      "icon": "➡️",
      "x": 650,
      "y": 410,
      "w": 190
    },
    {
      "id": "evicted",
      "label": "Evicted",
      "sub": "removed key",
      "icon": "🗑️",
      "x": 900,
      "y": 410,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Capacity 3",
      "steps": [
        {
          "from": "client",
          "to": "map",
          "label": "get(B)",
          "note": "The map finds B's node in O(1).",
          "vars": {
            "Order": "A, B, C (C newest)"
          }
        },
        {
          "from": "map",
          "to": "mid",
          "label": "found",
          "kind": "ok",
          "note": "Without the list we'd have to search for the oldest item; with it, order is kept by position."
        },
        {
          "from": "mid",
          "to": "head",
          "label": "move to front",
          "kind": "ok",
          "note": "B is unlinked and re-linked at the head in O(1) because each node knows its neighbours.",
          "vars": {
            "Order": "A, C, B"
          }
        },
        {
          "from": "client",
          "to": "map",
          "label": "put(D) when full",
          "note": "The cache already holds 3 items.",
          "vars": {
            "Size": "3 (full)"
          }
        },
        {
          "from": "tail",
          "to": "evicted",
          "label": "remove tail",
          "kind": "warn",
          "note": "The least recently used item at the tail is removed from both the list and the map.",
          "vars": {
            "Evicted": "A"
          }
        },
        {
          "from": "map",
          "to": "head",
          "label": "insert D at head",
          "kind": "ok",
          "note": "D becomes the most recent item.",
          "vars": {
            "Order": "C, B, D"
          }
        }
      ]
    }
  ]
};
