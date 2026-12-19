FLOWS["dbms/keys-constraints"] = {
  "title": "Foreign keys and constraints reject bad data at the database",
  "nodes": [
    {
      "id": "app",
      "label": "Any client",
      "sub": "app, script, other service",
      "icon": "🧑‍💻",
      "w": 190,
      "x": 120,
      "y": 250
    },
    {
      "id": "cust",
      "label": "customer",
      "sub": "PK id · UNIQUE email",
      "icon": "👤",
      "w": 190,
      "x": 480,
      "y": 90
    },
    {
      "id": "ord",
      "label": "orders",
      "sub": "FK customer_id · CHECK amount ≥ 0",
      "icon": "🧾",
      "w": 250,
      "x": 480,
      "y": 250
    },
    {
      "id": "item",
      "label": "order_item",
      "sub": "PK (order_id, line_no) · ON DELETE CASCADE",
      "icon": "📦",
      "w": 290,
      "x": 480,
      "y": 420
    },
    {
      "id": "ok",
      "label": "Accepted",
      "icon": "✅",
      "x": 880,
      "y": 150,
      "w": 120
    },
    {
      "id": "err",
      "label": "Rejected",
      "sub": "constraint violation",
      "icon": "⛔",
      "w": 170,
      "x": 870,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Integrity checks",
      "steps": [
        {
          "from": "app",
          "to": "ord",
          "label": "INSERT order for customer 7",
          "note": "The FK requires customer 7 to exist."
        },
        {
          "from": "ord",
          "to": "cust",
          "label": "lookup PK 7 → found",
          "note": "Lookup PK 7 → found"
        },
        {
          "from": "ord",
          "to": "ok",
          "label": "insert ok",
          "kind": "ok",
          "note": "Insert ok",
          "vars": {
            "Orders": "1 saved"
          }
        },
        {
          "from": "app",
          "to": "ord",
          "label": "INSERT order for customer 999",
          "note": "INSERT order for customer 999"
        },
        {
          "from": "ord",
          "to": "err",
          "label": "FK violation",
          "kind": "err",
          "note": "No orphan orders: referential integrity.",
          "vars": {
            "Result": "FK violation"
          }
        },
        {
          "from": "app",
          "to": "cust",
          "label": "INSERT duplicate email",
          "note": "INSERT duplicate email"
        },
        {
          "from": "cust",
          "to": "err",
          "label": "UNIQUE violation",
          "kind": "err",
          "note": "Reliable even when two requests race.",
          "vars": {
            "Result": "UNIQUE violation"
          }
        },
        {
          "from": "app",
          "to": "ord",
          "label": "amount = -50",
          "note": "Amount = -50"
        },
        {
          "from": "ord",
          "to": "err",
          "label": "CHECK violation",
          "kind": "err",
          "note": "CHECK violation",
          "vars": {
            "Result": "CHECK violation"
          }
        }
      ]
    },
    {
      "name": "Delete actions",
      "steps": [
        {
          "from": "app",
          "to": "ord",
          "label": "DELETE order 1001",
          "note": "Order_item has ON DELETE CASCADE."
        },
        {
          "from": "ord",
          "to": "item",
          "label": "cascade: delete its lines",
          "kind": "warn",
          "note": "Children are removed automatically.",
          "vars": {
            "Lines_deleted": "2"
          }
        },
        {
          "from": "app",
          "to": "cust",
          "label": "DELETE customer 7",
          "note": "Orders uses ON DELETE RESTRICT."
        },
        {
          "from": "cust",
          "to": "err",
          "label": "restricted: orders exist",
          "kind": "err",
          "note": "You must deal with the orders first.",
          "vars": {
            "Result": "blocked, orders exist"
          }
        }
      ]
    }
  ]
};
