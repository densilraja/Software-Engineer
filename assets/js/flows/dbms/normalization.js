FLOWS["dbms/normalization"] = {
  "title": "Decomposing a wide order table into 3NF",
  "nodes": [
    {
      "id": "flat",
      "label": "order_flat",
      "sub": "order, customer, city, product, price",
      "icon": "📋",
      "w": 260,
      "x": 160,
      "y": 250
    },
    {
      "id": "anom",
      "label": "Update anomaly",
      "sub": "Asha moves city",
      "icon": "⚠️",
      "w": 170,
      "x": 160,
      "y": 440
    },
    {
      "id": "cust",
      "label": "customers",
      "sub": "id, name, city",
      "icon": "👤",
      "w": 170,
      "x": 560,
      "y": 70
    },
    {
      "id": "prod",
      "label": "products",
      "sub": "id, name, price",
      "icon": "📦",
      "w": 170,
      "x": 560,
      "y": 250
    },
    {
      "id": "orders",
      "label": "orders",
      "sub": "id, customer_id",
      "icon": "🧾",
      "w": 170,
      "x": 560,
      "y": 430
    },
    {
      "id": "items",
      "label": "order_items",
      "sub": "order_id, product_id, qty",
      "icon": "🔗",
      "w": 200,
      "x": 860,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Decompose",
      "steps": [
        {
          "from": "flat",
          "to": "prod",
          "label": "2NF: product name/price depend on product_id only",
          "note": "Partial dependency on the composite key (order_id, product_id) is removed.",
          "vars": {
            "Dishes": "stored once"
          }
        },
        {
          "from": "flat",
          "to": "cust",
          "label": "3NF: city depends on customer, not order",
          "note": "Transitive dependency order → customer → city is removed.",
          "vars": {
            "Customers": "stored once"
          }
        },
        {
          "from": "flat",
          "to": "orders",
          "label": "order facts",
          "note": "Orders keep only the customer reference."
        },
        {
          "from": "flat",
          "to": "items",
          "label": "line facts: qty",
          "note": "What depends on the whole key stays together."
        },
        {
          "from": "anom",
          "to": "cust",
          "label": "UPDATE 1 row",
          "kind": "ok",
          "note": "Each fact is stored once, so updates can't contradict each other.",
          "vars": {
            "Rows_to_change": "1"
          }
        },
        {
          "from": "items",
          "to": "prod",
          "label": "join when needed",
          "note": "Reads need joins; denormalize selectively if a hot query suffers."
        }
      ]
    },
    {
      "name": "Problem",
      "steps": [
        {
          "from": "anom",
          "to": "flat",
          "label": "UPDATE city for Asha",
          "note": "The city is repeated in every row of every order Asha placed.",
          "vars": {
            "Rows_with_city": "3"
          }
        },
        {
          "at": "flat",
          "label": "3 rows to change, 1 missed",
          "kind": "err",
          "note": "Now the table says Asha lives in two cities.",
          "vars": {
            "Cities_for_Asha": "2 (bug)"
          }
        }
      ]
    }
  ]
};
