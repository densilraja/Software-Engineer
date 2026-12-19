FLOWS["nosql/mongodb"] = {
  "title": "Top spenders from the food app's orders collection",
  "nodes": [
    {
      "id": "col",
      "label": "orders",
      "sub": "1M BSON docs",
      "icon": "🍃",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "m",
      "label": "$match",
      "sub": "status=PAID",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "g",
      "label": "$group",
      "sub": "sum(total)",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "s",
      "label": "$sort",
      "sub": "desc",
      "icon": "⬇️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Pipeline stages",
      "steps": [
        {
          "from": "col",
          "to": "m",
          "label": "IXSCAN",
          "note": "Put $match FIRST so MongoDB uses an index and shrinks the stream early.",
          "vars": {
            "Used": "index on status"
          }
        },
        {
          "from": "m",
          "to": "g",
          "label": "200k paid docs",
          "note": "Groups matching documents by userId and sums totals.",
          "vars": {
            "Docs": "200k paid"
          }
        },
        {
          "from": "g",
          "to": "s",
          "label": "top spenders",
          "kind": "ok",
          "note": "Returns sorted summary documents.",
          "vars": {
            "Result": "top spenders list"
          }
        }
      ]
    }
  ]
};
