FLOWS["lld/dip"] = {
  "title": "Inverting the dependency so the domain owns the interface",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "high-level policy",
      "icon": "⚙️",
      "w": 170,
      "x": 140,
      "y": 250
    },
    {
      "id": "port",
      "label": "OrderRepository",
      "sub": "interface (domain)",
      "icon": "🔌",
      "w": 190,
      "x": 470,
      "y": 120
    },
    {
      "id": "notifier",
      "label": "Notifier",
      "sub": "interface (domain)",
      "icon": "🔔",
      "w": 170,
      "x": 470,
      "y": 380
    },
    {
      "id": "jpa",
      "label": "JpaOrderRepository",
      "sub": "infrastructure",
      "icon": "🐘",
      "w": 200,
      "x": 820,
      "y": 60
    },
    {
      "id": "fake",
      "label": "InMemoryRepository",
      "sub": "tests",
      "icon": "🧪",
      "w": 200,
      "x": 820,
      "y": 190
    },
    {
      "id": "ses",
      "label": "SesNotifier",
      "sub": "infrastructure",
      "icon": "✉️",
      "w": 170,
      "x": 820,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Wiring",
      "steps": [
        {
          "from": "svc",
          "to": "port",
          "label": "uses abstraction",
          "note": "The service only knows the interface its own module defines.",
          "vars": {
            "Service_knows": "OrderRepository interface"
          }
        },
        {
          "from": "jpa",
          "to": "port",
          "label": "implements",
          "kind": "ok",
          "note": "The source dependency points inward: infrastructure depends on the domain."
        },
        {
          "from": "ses",
          "to": "notifier",
          "label": "implements",
          "kind": "ok",
          "note": "Same for notifications."
        },
        {
          "from": "svc",
          "to": "notifier",
          "label": "orderPlaced()",
          "note": "At runtime calls flow outward through the interface.",
          "vars": {
            "Sent": "order placed email"
          }
        }
      ]
    },
    {
      "name": "Swap in tests",
      "steps": [
        {
          "from": "fake",
          "to": "port",
          "label": "implements",
          "note": "A fake repository for unit tests."
        },
        {
          "from": "svc",
          "to": "fake",
          "label": "save() in memory",
          "kind": "ok",
          "note": "No database needed; the service code is unchanged.",
          "vars": {
            "Database_used": "none (test)"
          }
        }
      ]
    }
  ]
};
