FLOWS["jpa-hibernate/lazy-vs-eager"] = {
  "title": "Showing Ravi's order screen: lazy items, eager customer",
  "nodes": [
    {
      "id": "svc",
      "label": "Service",
      "sub": "getOrder(42)",
      "icon": "☕",
      "x": 110,
      "y": 260
    },
    {
      "id": "order",
      "label": "Order",
      "sub": "loaded",
      "icon": "🧾",
      "x": 340,
      "y": 260
    },
    {
      "id": "proxy",
      "label": "items proxy",
      "sub": "PersistentBag",
      "icon": "👻",
      "x": 590,
      "y": 110
    },
    {
      "id": "cust",
      "label": "customer",
      "sub": "@ManyToOne EAGER",
      "icon": "👤",
      "x": 590,
      "y": 420
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "SQL",
      "icon": "🗄️",
      "x": 860,
      "y": 260,
      "w": 140
    },
    {
      "id": "view",
      "label": "Controller / JSON",
      "sub": "outside tx",
      "icon": "🌐",
      "x": 340,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Inside the transaction",
      "steps": [
        {
          "from": "svc",
          "to": "db",
          "label": "SELECT order",
          "note": "Loading the order runs one query.",
          "vars": {
            "SQL": "1 (order 48213)"
          }
        },
        {
          "from": "db",
          "to": "cust",
          "label": "JOIN customer (EAGER)",
          "note": "ManyToOne and OneToOne default to EAGER, so the customer is fetched right away even if you never use it.",
          "vars": {
            "Customer": "Ravi (loaded with order)"
          }
        },
        {
          "from": "order",
          "to": "proxy",
          "label": "items = proxy",
          "note": "OneToMany defaults to LAZY. Hibernate puts an empty proxy collection there.",
          "vars": {
            "Items": "not loaded yet"
          }
        },
        {
          "from": "svc",
          "to": "proxy",
          "label": "order.getItems().size()",
          "note": "The first real use of the collection triggers loading.",
          "vars": {
            "Asked": "items.size()"
          }
        },
        {
          "from": "proxy",
          "to": "db",
          "label": "SELECT items",
          "kind": "ok",
          "note": "A second query runs only when the items are needed.",
          "vars": {
            "SQL": "2",
            "Items": "2 Chicken Biryani"
          }
        }
      ]
    },
    {
      "name": "Outside the transaction",
      "steps": [
        {
          "from": "view",
          "to": "proxy",
          "label": "serialize items",
          "kind": "err",
          "note": "The transaction is over, so the session is closed: LazyInitializationException.",
          "vars": {
            "Error": "LazyInitializationException"
          }
        },
        {
          "from": "svc",
          "to": "db",
          "label": "JOIN FETCH / DTO",
          "kind": "ok",
          "note": "Fix it by fetching what you need in the query (JOIN FETCH, @EntityGraph) or returning a DTO.",
          "code": "@Query(\"select o from Order o join fetch o.items where o.id = :id\")\nOptional<Order> findWithItems(Long id);",
          "vars": {
            "SQL": "1 with JOIN FETCH"
          }
        }
      ]
    }
  ]
};
