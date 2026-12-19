FLOWS["spring-boot/spring-data-jpa"] = {
  "title": "The N+1 problem and its fix, plus dirty checking",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "@Transactional",
      "icon": "⚙️",
      "w": 170,
      "x": 110,
      "y": 240
    },
    {
      "id": "repo",
      "label": "OrderRepository",
      "sub": "Spring Data proxy",
      "icon": "🗂️",
      "w": 180,
      "x": 370,
      "y": 100
    },
    {
      "id": "pc",
      "label": "Persistence context",
      "sub": "1st-level cache",
      "icon": "🧠",
      "w": 190,
      "x": 370,
      "y": 380
    },
    {
      "id": "hib",
      "label": "Hibernate",
      "sub": "SQL generator",
      "icon": "🐻",
      "w": 160,
      "x": 640,
      "y": 240
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "orders, order_lines",
      "icon": "🐘",
      "w": 170,
      "x": 880,
      "y": 240
    }
  ],
  "scenarios": [
    {
      "name": "N+1",
      "steps": [
        {
          "from": "svc",
          "to": "repo",
          "label": "findAll()",
          "note": "Load 100 orders.",
          "vars": {
            "Orders_loaded": "100 (today's orders)"
          }
        },
        {
          "from": "hib",
          "to": "db",
          "label": "select * from orders",
          "note": "1 query.",
          "vars": {
            "Queries": "1"
          }
        },
        {
          "from": "svc",
          "to": "pc",
          "label": "order.getLines() ×100",
          "kind": "warn",
          "note": "Lines is LAZY, so each access triggers a load."
        },
        {
          "from": "hib",
          "to": "db",
          "label": "select … where order_id=? ×100",
          "kind": "err",
          "note": "100 more queries: the N+1 problem.",
          "vars": {
            "Queries": "101"
          }
        }
      ]
    },
    {
      "name": "Fetch join",
      "steps": [
        {
          "from": "svc",
          "to": "repo",
          "label": "findAllWithLines()",
          "note": "A query with join fetch (or @EntityGraph).",
          "code": "@Query(\"select distinct o from Order o join fetch o.lines\")",
          "vars": {
            "Method": "findAllWithLines()"
          }
        },
        {
          "from": "hib",
          "to": "db",
          "label": "1 query with JOIN",
          "kind": "ok",
          "note": "Orders and lines arrive together.",
          "vars": {
            "Queries": "1"
          }
        },
        {
          "from": "hib",
          "to": "pc",
          "label": "managed entities",
          "kind": "ok",
          "note": "Accessing lines now needs no extra queries."
        }
      ]
    },
    {
      "name": "Dirty checking",
      "steps": [
        {
          "from": "svc",
          "to": "repo",
          "label": "findById(42)",
          "note": "Inside @Transactional.",
          "vars": {
            "Order": "48213 loaded"
          }
        },
        {
          "from": "repo",
          "to": "pc",
          "label": "Order#42 managed",
          "note": "Hibernate keeps a snapshot of its loaded state."
        },
        {
          "at": "svc",
          "label": "order.setStatus(SHIPPED)",
          "note": "Only the Java object changes; no save() call.",
          "vars": {
            "Status": "OUT_FOR_DELIVERY (in memory)"
          }
        },
        {
          "from": "pc",
          "to": "hib",
          "label": "commit → flush: state differs",
          "note": "At commit Hibernate compares with the snapshot."
        },
        {
          "from": "hib",
          "to": "db",
          "label": "update orders set status=?, version=6 where id=42 and version=5",
          "kind": "ok",
          "note": "Dirty checking plus @Version optimistic locking.",
          "vars": {
            "SQL": "1 UPDATE, version 5 to 6"
          }
        }
      ]
    }
  ]
};
