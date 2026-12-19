FLOWS["jpa-hibernate/mappings-relationships"] = {
  "title": "Ravi, his orders and the dishes in them: who owns the foreign key",
  "nodes": [
    {
      "id": "customer",
      "label": "Customer",
      "sub": "@OneToMany(mappedBy)",
      "icon": "👤",
      "x": 130,
      "y": 120,
      "w": 170
    },
    {
      "id": "order",
      "label": "Order",
      "sub": "@ManyToOne owner",
      "icon": "🧾",
      "x": 420,
      "y": 120,
      "w": 160
    },
    {
      "id": "product",
      "label": "Product",
      "sub": "@ManyToMany",
      "icon": "📦",
      "x": 760,
      "y": 120
    },
    {
      "id": "orders",
      "label": "orders table",
      "sub": "customer_id FK",
      "icon": "🗄️",
      "x": 420,
      "y": 400
    },
    {
      "id": "join",
      "label": "order_product",
      "sub": "join table",
      "icon": "🗄️",
      "x": 760,
      "y": 400
    },
    {
      "id": "hib",
      "label": "Hibernate",
      "sub": "reads mappings",
      "icon": "🧠",
      "x": 130,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Mapping a relationship",
      "steps": [
        {
          "from": "hib",
          "to": "order",
          "label": "@ManyToOne customer",
          "note": "The side with the foreign key column is the owning side. Here that is Order.",
          "code": "@ManyToOne(fetch = FetchType.LAZY)\n@JoinColumn(name = \"customer_id\")\nprivate Customer customer;",
          "vars": {
            "Owner": "Order.customer"
          }
        },
        {
          "from": "order",
          "to": "orders",
          "label": "customer_id column",
          "note": "Hibernate writes the FK from the owning side only.",
          "vars": {
            "customer_id": "Ravi's id"
          }
        },
        {
          "from": "customer",
          "to": "order",
          "label": "mappedBy=\"customer\"",
          "note": "The Customer side is the inverse side. It mirrors the relation but never writes the FK.",
          "code": "@OneToMany(mappedBy = \"customer\", cascade = CascadeType.ALL, orphanRemoval = true)\nprivate List<Order> orders = new ArrayList<>();",
          "vars": {
            "Inverse": "Customer.orders"
          }
        },
        {
          "from": "order",
          "to": "product",
          "label": "@ManyToMany",
          "note": "Order and Product are many-to-many.",
          "vars": {
            "Order_48213": "Chicken Biryani, Raita"
          }
        },
        {
          "from": "product",
          "to": "join",
          "label": "order_product rows",
          "kind": "ok",
          "note": "A join table holds pairs of order_id and product_id.",
          "vars": {
            "Join_rows": "2"
          }
        }
      ]
    },
    {
      "name": "Only the inverse side updated",
      "steps": [
        {
          "from": "customer",
          "to": "order",
          "label": "customer.getOrders().add(o)",
          "kind": "warn",
          "note": "Adding only to the inverse list does not set order.customer.",
          "vars": {
            "Ravi.orders": "has the new order"
          }
        },
        {
          "from": "order",
          "to": "orders",
          "label": "customer_id = NULL",
          "kind": "err",
          "note": "The FK stays NULL. Always set both sides, ideally in a helper method like addOrder().",
          "vars": {
            "customer_id": "NULL (bug)"
          }
        }
      ]
    }
  ]
};
