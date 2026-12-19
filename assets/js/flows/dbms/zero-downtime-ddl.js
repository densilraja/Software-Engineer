FLOWS["dbms/zero-downtime-ddl"] = {
  "title": "Expand-and-Contract column rename with zero downtime",
  "nodes": [
    {
      "id": "old",
      "label": "App v1 pods",
      "sub": "reads old col",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "db",
      "label": "orders table",
      "sub": "old + new col",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "new",
      "label": "App v2 pods",
      "sub": "dual-writes",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "bf",
      "label": "Backfill job",
      "sub": "10k batches",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "3-phase migration",
      "steps": [
        {
          "at": "db",
          "label": "1. Expand: add col",
          "kind": "ok",
          "note": "Adds nullable new column; v1 pods keep running untouched.",
          "vars": {
            "Phase": "Expand",
            "Errors": "0"
          }
        },
        {
          "from": "new",
          "to": "db",
          "label": "2. Dual-write",
          "note": "v2 writes both columns while v1 drains out.",
          "vars": {
            "Phase": "Dual-write",
            "Errors": "0"
          }
        },
        {
          "from": "bf",
          "to": "db",
          "label": "backfill old rows",
          "note": "Copies historical rows in small 10k-row batches.",
          "vars": {
            "Backfill": "100%"
          }
        },
        {
          "at": "db",
          "label": "3. Contract: drop old",
          "kind": "ok",
          "note": "Once v1 is gone and reads use new col, drop old column safely.",
          "vars": {
            "Phase": "Contract",
            "Errors": "0"
          }
        }
      ]
    }
  ]
};
