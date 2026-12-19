FLOWS["dbms/er-modelling"] = {
  "title": "Food app tables: customers, orders, order items, dishes",
  "nodes": [
    {
      "id": "cust",
      "label": "customers",
      "sub": "PK id · email UNIQUE",
      "icon": "👤",
      "w": 190,
      "x": 130,
      "y": 100
    },
    {
      "id": "orders",
      "label": "orders",
      "sub": "PK id · FK customer_id",
      "icon": "🧾",
      "w": 200,
      "x": 470,
      "y": 100
    },
    {
      "id": "items",
      "label": "order_items",
      "sub": "PK (order_id, product_id)",
      "icon": "🔗",
      "w": 210,
      "x": 470,
      "y": 330
    },
    {
      "id": "prod",
      "label": "products",
      "sub": "PK id · sku UNIQUE",
      "icon": "📦",
      "w": 180,
      "x": 840,
      "y": 330
    },
    {
      "id": "app",
      "label": "App",
      "sub": "INSERT",
      "icon": "🖥️",
      "x": 130,
      "y": 400
    },
    {
      "id": "db",
      "label": "Constraint check",
      "sub": "referential integrity",
      "icon": "🛡️",
      "w": 190,
      "x": 840,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Relationships",
      "steps": [
        {
          "from": "cust",
          "to": "orders",
          "label": "1 : N (places)",
          "note": "One customer has many orders, so the FK lives on orders.",
          "vars": {
            "Ravi_orders": "many"
          }
        },
        {
          "from": "orders",
          "to": "items",
          "label": "1 : N",
          "note": "An order has many lines.",
          "vars": {
            "Order_48213_lines": "2"
          }
        },
        {
          "from": "prod",
          "to": "items",
          "label": "1 : N",
          "note": "A product appears in many lines.",
          "vars": {
            "Biryani_in_lines": "many"
          }
        },
        {
          "at": "items",
          "label": "M : N via junction table",
          "kind": "ok",
          "note": "Orders ⇄ products is many-to-many, resolved by order_items."
        }
      ]
    },
    {
      "name": "Integrity",
      "steps": [
        {
          "from": "app",
          "to": "orders",
          "label": "INSERT customer_id = 999",
          "note": "No customer 999 exists."
        },
        {
          "from": "orders",
          "to": "db",
          "label": "FK check",
          "note": "The database verifies the referenced row."
        },
        {
          "from": "db",
          "to": "app",
          "label": "ERROR: violates foreign key",
          "kind": "err",
          "note": "Orphan data is rejected.",
          "vars": {
            "Result": "rejected (no customer 999)"
          }
        },
        {
          "from": "app",
          "to": "cust",
          "label": "INSERT duplicate email",
          "note": "Another account with the same email."
        },
        {
          "from": "db",
          "to": "app",
          "label": "ERROR: unique violation",
          "kind": "err",
          "note": "The alternate key (UNIQUE) enforces business rules in the database.",
          "vars": {
            "Result": "rejected (email taken)"
          }
        },
        {
          "from": "app",
          "to": "orders",
          "label": "DELETE order 7",
          "note": "ON DELETE CASCADE on order_items."
        },
        {
          "from": "orders",
          "to": "items",
          "label": "cascade delete lines",
          "kind": "ok",
          "note": "Dependent (weak entity) rows go too.",
          "vars": {
            "Lines_deleted": "with order 7"
          }
        }
      ]
    }
  ]
};
