FLOWS["kafka/kafka-connect"] = {
  "title": "Keeping restaurant search up to date with Debezium, no code changes",
  "nodes": [
    {
      "id": "app",
      "label": "order-service",
      "sub": "writes MySQL",
      "icon": "☕",
      "x": 110,
      "y": 120
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "orders, menus",
      "icon": "🐘",
      "x": 110,
      "y": 350
    },
    {
      "id": "src",
      "label": "Debezium source",
      "sub": "Connect worker",
      "icon": "🔌",
      "w": 180,
      "x": 380,
      "y": 350
    },
    {
      "id": "reg",
      "label": "Schema Registry",
      "sub": "Avro schemas",
      "icon": "📐",
      "w": 170,
      "x": 380,
      "y": 110
    },
    {
      "id": "topic",
      "label": "db.menus",
      "sub": "change events",
      "icon": "📜",
      "w": 190,
      "x": 650,
      "y": 350
    },
    {
      "id": "sink",
      "label": "Elasticsearch sink",
      "sub": "connector",
      "icon": "🔌",
      "w": 180,
      "x": 650,
      "y": 110
    },
    {
      "id": "es",
      "label": "Search index",
      "icon": "🔎",
      "x": 900,
      "y": 230,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Change data capture",
      "steps": [
        {
          "from": "app",
          "to": "db",
          "label": "UPDATE menu SET available=0",
          "note": "Biryani House runs out of Mutton Biryani at 10:40 PM. The app just updates its database as usual.",
          "vars": {
            "Item": "Mutton Biryani",
            "In_DB": "sold out",
            "In_search": "available"
          }
        },
        {
          "from": "db",
          "to": "src",
          "label": "read binlog",
          "note": "Debezium reads the database log. The app does not publish anything itself."
        },
        {
          "from": "src",
          "to": "reg",
          "label": "register schema",
          "note": "The event shape is checked so a column rename cannot silently break consumers."
        },
        {
          "from": "src",
          "to": "topic",
          "label": "before/after change event",
          "note": "Every committed change becomes one event: available went from 1 to 0."
        },
        {
          "from": "topic",
          "to": "sink",
          "label": "consume",
          "note": "The Elasticsearch sink connector reads it."
        },
        {
          "from": "sink",
          "to": "es",
          "label": "update search doc",
          "note": "Within about a second, search stops showing Mutton Biryani as available.",
          "kind": "ok",
          "vars": {
            "In_search": "sold out"
          }
        }
      ]
    }
  ]
};
