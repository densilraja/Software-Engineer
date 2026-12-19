FLOWS["jpa-hibernate"] = {
  "title": "Rider picks up Ravi's order: from repository call to SQL",
  "nodes": [
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "@Transactional",
      "icon": "☕",
      "x": 110,
      "y": 260
    },
    {
      "id": "repo",
      "label": "Repository",
      "sub": "Spring Data JPA",
      "icon": "📚",
      "x": 320,
      "y": 260
    },
    {
      "id": "em",
      "label": "EntityManager",
      "sub": "Hibernate Session",
      "icon": "🧠",
      "x": 540,
      "y": 260
    },
    {
      "id": "pc",
      "label": "Persistence context",
      "sub": "1st-level cache",
      "icon": "🗂️",
      "x": 540,
      "y": 90
    },
    {
      "id": "l2",
      "label": "2nd-level cache",
      "sub": "Ehcache / Redis",
      "icon": "⚡",
      "x": 540,
      "y": 440
    },
    {
      "id": "pool",
      "label": "HikariCP",
      "sub": "connection pool",
      "icon": "🔌",
      "x": 760,
      "y": 260
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "orders table",
      "icon": "🗄️",
      "x": 920,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Load and update an order",
      "steps": [
        {
          "from": "svc",
          "to": "repo",
          "label": "findById(48213)",
          "note": "The rider app marks Ravi's order as picked up. The service asks the repository for order 48213 inside a transaction.",
          "code": "Order o = orderRepo.findById(42L).orElseThrow();",
          "vars": {
            "Order": "48213"
          }
        },
        {
          "from": "repo",
          "to": "em",
          "label": "em.find(Order, 48213)",
          "note": "Spring Data turns the method into an EntityManager call."
        },
        {
          "from": "em",
          "to": "pc",
          "label": "already loaded?",
          "note": "Hibernate first checks the persistence context. Nothing there yet.",
          "vars": {
            "In_context": "no"
          }
        },
        {
          "from": "em",
          "to": "pool",
          "label": "borrow connection",
          "note": "It needs SQL, so it borrows a JDBC connection from the pool."
        },
        {
          "from": "pool",
          "to": "db",
          "label": "SELECT ... WHERE id=48213",
          "note": "One SELECT runs. The row becomes a managed Order object.",
          "vars": {
            "SQL_count": "1"
          }
        },
        {
          "from": "em",
          "to": "pc",
          "label": "store + snapshot",
          "kind": "ok",
          "note": "The entity and a snapshot of its values are kept in the persistence context.",
          "vars": {
            "Status": "PREPARING (snapshot kept)"
          }
        },
        {
          "from": "svc",
          "to": "em",
          "label": "o.setStatus(OUT_FOR_DELIVERY)",
          "note": "You just change a field. No save() call is needed for a managed entity.",
          "code": "o.setStatus(Status.PAID);   // no save() needed",
          "vars": {
            "Status": "OUT_FOR_DELIVERY (in memory)"
          }
        },
        {
          "from": "em",
          "to": "db",
          "label": "commit: UPDATE orders",
          "kind": "ok",
          "note": "At commit Hibernate compares with the snapshot (dirty checking) and sends one UPDATE.",
          "vars": {
            "SQL_count": "2 (UPDATE)"
          }
        }
      ]
    },
    {
      "name": "Read it again",
      "steps": [
        {
          "from": "svc",
          "to": "em",
          "label": "findById(48213) again",
          "note": "Same transaction, same id."
        },
        {
          "from": "em",
          "to": "pc",
          "label": "cache hit",
          "kind": "ok",
          "note": "Returned from the persistence context. No SQL at all.",
          "vars": {
            "SQL_count": "2 (no new query)"
          }
        },
        {
          "from": "em",
          "to": "l2",
          "label": "new tx: 2nd-level?",
          "note": "In a new transaction the 1st-level cache is empty, so Hibernate can try the optional 2nd-level cache."
        },
        {
          "from": "l2",
          "to": "em",
          "label": "hit: no SELECT",
          "kind": "ok",
          "note": "If the entity is cached there, the database is skipped.",
          "vars": {
            "SQL_count": "0 in the new tx"
          }
        }
      ]
    }
  ]
};
