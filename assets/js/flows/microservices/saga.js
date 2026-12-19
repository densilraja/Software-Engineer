FLOWS["microservices/saga"] = {
  "title": "Ravi's order across services, and what happens when biryani sells out",
  "nodes": [
    {
      "id": "orch",
      "label": "Order saga",
      "sub": "orchestrator",
      "icon": "🎼",
      "x": 170,
      "y": 260,
      "w": 200
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "#48213",
      "icon": "🧾",
      "x": 600,
      "y": 60
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "charge / refund",
      "icon": "💳",
      "x": 600,
      "y": 190
    },
    {
      "id": "inv",
      "label": "restaurant-service",
      "sub": "hold / release",
      "icon": "🍛",
      "x": 600,
      "y": 320
    },
    {
      "id": "ship",
      "label": "delivery-service",
      "sub": "assign rider",
      "icon": "🛵",
      "x": 600,
      "y": 450
    },
    {
      "id": "user",
      "label": "Ravi",
      "sub": "the app",
      "icon": "📱",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Success",
      "steps": [
        {
          "from": "orch",
          "to": "order",
          "label": "create order PENDING",
          "note": "Each step is a small local transaction in one service.",
          "vars": {
            "Order": "#48213",
            "Status": "PENDING",
            "Money": "₹0"
          }
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "charge ₹598",
          "note": "Payment succeeds.",
          "vars": {
            "Money": "₹598 charged"
          }
        },
        {
          "from": "orch",
          "to": "inv",
          "label": "hold 2 biryanis",
          "note": "The kitchen accepts.",
          "vars": {
            "Status": "ACCEPTED"
          }
        },
        {
          "from": "orch",
          "to": "ship",
          "label": "assign a rider",
          "note": "Rider Arjun, 1.5 km away, accepts."
        },
        {
          "from": "orch",
          "to": "order",
          "label": "CONFIRMED",
          "note": "The saga finishes.",
          "vars": {
            "Status": "CONFIRMED"
          }
        },
        {
          "from": "order",
          "to": "user",
          "label": "\"Order confirmed, ETA 35 min\"",
          "note": "Ravi saw PENDING for about a second, then CONFIRMED. That short gap is eventual consistency.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Sold out, so undo",
      "steps": [
        {
          "from": "orch",
          "to": "order",
          "label": "create order PENDING",
          "note": "Meera orders the last Mutton Biryani at 10:40 PM.",
          "vars": {
            "Order": "#48290",
            "Status": "PENDING",
            "Money": "₹0"
          }
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "charge ₹379",
          "note": "Payment succeeds.",
          "vars": {
            "Money": "₹379 charged"
          }
        },
        {
          "from": "orch",
          "to": "inv",
          "label": "hold 1 mutton biryani",
          "note": "But the restaurant sold its last portion a second ago."
        },
        {
          "from": "inv",
          "to": "orch",
          "label": "SOLD OUT",
          "note": "This step fails. There is no rollback across services.",
          "kind": "err"
        },
        {
          "from": "orch",
          "to": "pay",
          "label": "refund ₹379 (compensate)",
          "note": "Finished steps are undone in reverse order.",
          "vars": {
            "Money": "₹379 refunded"
          }
        },
        {
          "from": "orch",
          "to": "order",
          "label": "CANCELLED (compensate)",
          "note": "The order is marked cancelled.",
          "vars": {
            "Status": "CANCELLED"
          }
        },
        {
          "from": "order",
          "to": "user",
          "label": "\"Sold out. Refund started.\"",
          "note": "Meera is not charged for food she will never get. Everything ends consistent.",
          "kind": "ok"
        }
      ]
    }
  ]
};
