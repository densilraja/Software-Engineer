FLOWS["jpa-hibernate/n-plus-one"] = {
  "title": "Restaurant dashboard shows tonight's 100 orders and who placed them",
  "nodes": [
    {
      "id": "app",
      "label": "OrderService",
      "sub": "list 100 orders",
      "icon": "☕",
      "x": 110,
      "y": 260
    },
    {
      "id": "hib",
      "label": "Hibernate",
      "sub": "lazy proxies",
      "icon": "🧠",
      "x": 360,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "orders, customers",
      "icon": "🗄️",
      "x": 650,
      "y": 260
    },
    {
      "id": "log",
      "label": "SQL log",
      "sub": "statement count",
      "icon": "📊",
      "x": 880,
      "y": 100,
      "w": 140
    },
    {
      "id": "fix",
      "label": "JOIN FETCH",
      "sub": "or @EntityGraph",
      "icon": "🛠️",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "The problem",
      "steps": [
        {
          "from": "app",
          "to": "hib",
          "label": "findAll()",
          "note": "Load 100 orders.",
          "code": "List<Order> orders = orderRepo.findAll();\nfor (Order o : orders) o.getCustomer().getName();",
          "vars": {
            "Orders": "100"
          }
        },
        {
          "from": "hib",
          "to": "db",
          "label": "1 × SELECT orders",
          "note": "One query returns 100 rows.",
          "vars": {
            "Queries": "1"
          }
        },
        {
          "from": "app",
          "to": "hib",
          "label": "o.getCustomer() × 100",
          "note": "The loop touches each lazy customer.",
          "vars": {
            "Loop": "customer names"
          }
        },
        {
          "from": "hib",
          "to": "db",
          "label": "100 × SELECT customer",
          "kind": "err",
          "note": "Each touch fires its own query: 1 + N = 101 round trips.",
          "vars": {
            "Queries": "101"
          }
        },
        {
          "from": "db",
          "to": "log",
          "label": "101 statements",
          "kind": "err",
          "note": "Fast on your laptop with 5 rows, slow in production with thousands.",
          "vars": {
            "Page_load": "3.2s"
          }
        }
      ]
    },
    {
      "name": "The fix",
      "steps": [
        {
          "from": "app",
          "to": "fix",
          "label": "join fetch customer",
          "note": "Tell JPA to load the customers in the same query.",
          "code": "@Query(\"select o from Order o join fetch o.customer\")\nList<Order> findAllWithCustomer();",
          "vars": {
            "Fix": "join fetch customer"
          }
        },
        {
          "from": "fix",
          "to": "db",
          "label": "1 × SELECT ... JOIN",
          "kind": "ok",
          "note": "One query, one round trip.",
          "vars": {
            "Queries": "1"
          }
        },
        {
          "from": "db",
          "to": "log",
          "label": "1 statement",
          "kind": "ok",
          "note": "Measure it: enable statistics or a test that asserts the query count.",
          "vars": {
            "Page_load": "0.1s"
          }
        }
      ]
    }
  ]
};
