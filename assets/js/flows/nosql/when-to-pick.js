FLOWS["nosql/when-to-pick"] = {
  "title": "Database decision tree",
  "nodes": [
    {
      "id": "start",
      "label": "New Service",
      "sub": "requirements",
      "icon": "📋",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "acid",
      "label": "Need ACID?",
      "sub": "joins / money",
      "icon": "⚖️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "default choice",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "no",
      "label": "NoSQL",
      "sub": "scale / shape",
      "icon": "⚡",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Evaluate",
      "steps": [
        {
          "from": "start",
          "to": "acid",
          "label": "check patterns",
          "note": "Check read/write ratio, consistency, joins and growth.",
          "vars": {
            "Service": "new payouts service"
          }
        },
        {
          "from": "acid",
          "to": "pg",
          "label": "Yes (90%)",
          "kind": "ok",
          "note": "PostgreSQL covers most applications cleanly.",
          "vars": {
            "Pick": "PostgreSQL"
          }
        },
        {
          "from": "acid",
          "to": "no",
          "label": "Massive scale",
          "note": "Choose Redis, MongoDB, Cassandra or Neo4j to match the bottleneck.",
          "vars": {
            "Pick": "NoSQL for the bottleneck"
          }
        }
      ]
    }
  ]
};
