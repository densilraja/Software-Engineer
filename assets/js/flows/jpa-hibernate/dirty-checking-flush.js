FLOWS["jpa-hibernate/dirty-checking-flush"] = {
  "title": "No save() needed: snapshots, dirty checking and flush",
  "nodes": [
    {
      "id": "svc",
      "label": "Service",
      "sub": "@Transactional",
      "icon": "☕",
      "x": 110,
      "y": 260
    },
    {
      "id": "entity",
      "label": "Product entity",
      "sub": "managed",
      "icon": "📦",
      "x": 340,
      "y": 120
    },
    {
      "id": "snap",
      "label": "Snapshot",
      "sub": "values at load",
      "icon": "📸",
      "x": 340,
      "y": 400
    },
    {
      "id": "session",
      "label": "Session",
      "sub": "action queue",
      "icon": "🧠",
      "x": 600,
      "y": 260
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "products",
      "icon": "🗄️",
      "x": 880,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Commit flushes changes",
      "steps": [
        {
          "from": "svc",
          "to": "entity",
          "label": "load price=500",
          "note": "Loading an entity also stores a snapshot of its loaded values."
        },
        {
          "from": "entity",
          "to": "snap",
          "label": "copy values",
          "note": "The snapshot is what Hibernate compares against later."
        },
        {
          "from": "svc",
          "to": "entity",
          "label": "setPrice(450)",
          "note": "You only change the field.",
          "code": "product.setPrice(450); // no repository.save()"
        },
        {
          "from": "session",
          "to": "snap",
          "label": "compare at flush",
          "note": "Before commit (or before a query that needs fresh data) Hibernate compares every managed entity with its snapshot."
        },
        {
          "from": "session",
          "to": "db",
          "label": "UPDATE price=450",
          "kind": "ok",
          "note": "Only dirty entities get an UPDATE."
        }
      ]
    },
    {
      "name": "Flush before a query",
      "steps": [
        {
          "from": "svc",
          "to": "session",
          "label": "JPQL query",
          "note": "With FlushMode.AUTO, a query that touches the products table triggers a flush first."
        },
        {
          "from": "session",
          "to": "db",
          "label": "UPDATE then SELECT",
          "kind": "ok",
          "note": "So the query sees your own pending change."
        },
        {
          "from": "svc",
          "to": "session",
          "label": "readOnly = true",
          "kind": "ok",
          "note": "For read-only transactions Hibernate can skip snapshots and dirty checking, saving memory and CPU."
        }
      ]
    }
  ]
};
