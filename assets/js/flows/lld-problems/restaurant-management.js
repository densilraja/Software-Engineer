FLOWS["lld-problems/restaurant-management"] = {
  "title": "From table to kitchen to bill",
  "nodes": [
    {
      "id": "guest",
      "label": "Guests",
      "sub": "table for 4",
      "icon": "👨‍👩‍👧‍👦",
      "x": 100,
      "y": 250,
      "w": 150
    },
    {
      "id": "table",
      "label": "Table 6",
      "sub": "4 seats",
      "icon": "🪑",
      "x": 340,
      "y": 110,
      "w": 130
    },
    {
      "id": "waiter",
      "label": "Waiter app",
      "sub": "takes order",
      "icon": "🧑‍🍳",
      "x": 340,
      "y": 390,
      "w": 150
    },
    {
      "id": "kitchen",
      "label": "Kitchen queue",
      "sub": "commands",
      "icon": "🔥",
      "x": 640,
      "y": 390,
      "w": 160
    },
    {
      "id": "order",
      "label": "Order",
      "sub": "items, status",
      "icon": "🧾",
      "x": 640,
      "y": 110,
      "w": 130
    },
    {
      "id": "bill",
      "label": "Bill",
      "sub": "GST + service",
      "icon": "💳",
      "x": 900,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Dine in",
      "steps": [
        {
          "from": "guest",
          "to": "table",
          "label": "seat at table 6",
          "kind": "ok",
          "note": "A free table with enough seats is assigned (or a reservation is used).",
          "vars": {
            "Table_6": "occupied"
          }
        },
        {
          "from": "waiter",
          "to": "order",
          "label": "2 dosa, 1 coffee",
          "note": "The order is linked to the table.",
          "vars": {
            "Order": "2 dosa, 1 coffee"
          }
        },
        {
          "from": "order",
          "to": "kitchen",
          "label": "send KOT",
          "note": "Each item becomes a kitchen command in a queue.",
          "vars": {
            "Kitchen_queue": "3 items"
          }
        },
        {
          "from": "kitchen",
          "to": "waiter",
          "label": "dosa ready",
          "kind": "ok",
          "note": "The kitchen marks items ready and the waiter is notified.",
          "vars": {
            "Ready": "dosa"
          }
        },
        {
          "from": "order",
          "to": "bill",
          "label": "generate bill",
          "kind": "ok",
          "note": "Subtotal + 5% GST + optional service charge; split by guest if asked.",
          "vars": {
            "Bill": "₹294 (incl. 5% GST)"
          }
        },
        {
          "from": "bill",
          "to": "table",
          "label": "table free",
          "kind": "ok",
          "note": "After payment the table goes back to available.",
          "vars": {
            "Table_6": "free"
          }
        }
      ]
    }
  ]
};
