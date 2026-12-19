FLOWS["lld/state"] = {
  "title": "Ravi's order moves through its states",
  "nodes": [
    {
      "id": "created",
      "label": "Created",
      "sub": "pay / cancel",
      "icon": "🆕",
      "x": 110,
      "y": 120
    },
    {
      "id": "paid",
      "label": "Paid",
      "sub": "ship / cancel",
      "icon": "💳",
      "x": 380,
      "y": 120
    },
    {
      "id": "shipped",
      "label": "Shipped",
      "sub": "deliver",
      "icon": "🚚",
      "x": 650,
      "y": 120
    },
    {
      "id": "delivered",
      "label": "Delivered",
      "sub": "final",
      "icon": "📦",
      "x": 890,
      "y": 120
    },
    {
      "id": "cancelled",
      "label": "Cancelled",
      "sub": "final",
      "icon": "🚫",
      "x": 380,
      "y": 400
    },
    {
      "id": "order",
      "label": "Order (context)",
      "sub": "state = …",
      "icon": "🧾",
      "w": 170,
      "x": 110,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "order",
          "to": "created",
          "label": "pay()",
          "note": "Order delegates to its current state object.",
          "vars": {
            "State": "Created"
          }
        },
        {
          "from": "created",
          "to": "paid",
          "label": "capture payment → Paid",
          "kind": "ok",
          "note": "The state performs the action and returns the next state.",
          "vars": {
            "State": "Paid (₹598)"
          }
        },
        {
          "from": "paid",
          "to": "shipped",
          "label": "ship() → Shipped",
          "kind": "ok",
          "note": "Each state only implements the transitions it allows.",
          "vars": {
            "State": "Shipped"
          }
        },
        {
          "from": "shipped",
          "to": "delivered",
          "label": "deliver() → Delivered",
          "kind": "ok",
          "note": "Final state.",
          "vars": {
            "State": "Delivered"
          }
        }
      ]
    },
    {
      "name": "Cancel & invalid",
      "steps": [
        {
          "from": "paid",
          "to": "cancelled",
          "label": "cancel() → refund → Cancelled",
          "kind": "warn",
          "note": "Paid knows it must refund when cancelled; Created wouldn't.",
          "vars": {
            "State": "Cancelled",
            "Refund": "₹598"
          }
        },
        {
          "from": "order",
          "to": "cancelled",
          "label": "ship()",
          "note": "Someone tries to ship a cancelled order."
        },
        {
          "at": "cancelled",
          "label": "IllegalStateException",
          "kind": "err",
          "note": "Cancelled doesn't override ship(), so the default throws.",
          "vars": {
            "Result": "IllegalStateException"
          }
        }
      ]
    }
  ]
};
