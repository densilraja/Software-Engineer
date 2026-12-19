FLOWS["jpa-hibernate/entity-lifecycle"] = {
  "title": "Life of Ravi's Order entity: transient, managed, detached, removed",
  "nodes": [
    {
      "id": "code",
      "label": "Your code",
      "sub": "new Order()",
      "icon": "⌨️",
      "x": 110,
      "y": 260
    },
    {
      "id": "transient",
      "label": "Transient",
      "sub": "plain object",
      "icon": "🫧",
      "x": 320,
      "y": 110
    },
    {
      "id": "managed",
      "label": "Managed",
      "sub": "tracked by EM",
      "icon": "✅",
      "x": 560,
      "y": 260
    },
    {
      "id": "detached",
      "label": "Detached",
      "sub": "EM closed",
      "icon": "📤",
      "x": 320,
      "y": 420
    },
    {
      "id": "removed",
      "label": "Removed",
      "sub": "DELETE at flush",
      "icon": "🗑️",
      "x": 800,
      "y": 110
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "orders table",
      "icon": "🗄️",
      "x": 860,
      "y": 400,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Life of an entity",
      "steps": [
        {
          "from": "code",
          "to": "transient",
          "label": "new Order()",
          "note": "A new object knows nothing about Hibernate. It has no id and no row.",
          "code": "Order o = new Order(\"book\", 499);",
          "vars": {
            "State": "transient",
            "id": "null"
          }
        },
        {
          "from": "transient",
          "to": "managed",
          "label": "em.persist(o)",
          "note": "persist() makes it managed. The INSERT is queued, not sent yet.",
          "code": "em.persist(o);",
          "vars": {
            "State": "managed (INSERT queued)"
          }
        },
        {
          "from": "managed",
          "to": "db",
          "label": "flush: INSERT",
          "kind": "ok",
          "note": "At flush or commit the INSERT goes to the database and the id is set.",
          "vars": {
            "id": "48213"
          }
        },
        {
          "at": "managed",
          "label": "o.setPrice(399)",
          "note": "Changes to a managed entity are tracked automatically.",
          "vars": {
            "Total": "₹598 (tracked)"
          }
        },
        {
          "from": "managed",
          "to": "detached",
          "label": "tx ends / em.clear()",
          "note": "When the persistence context closes, the object is detached. Changes are no longer tracked.",
          "vars": {
            "State": "detached"
          }
        },
        {
          "from": "detached",
          "to": "managed",
          "label": "em.merge(o)",
          "note": "merge() copies a detached object's state onto a managed copy and returns that copy.",
          "code": "Order managed = em.merge(detached); // use the returned object",
          "vars": {
            "State": "managed again"
          }
        },
        {
          "from": "managed",
          "to": "removed",
          "label": "em.remove(o)",
          "note": "remove() marks it for deletion.",
          "vars": {
            "State": "removed"
          }
        },
        {
          "from": "removed",
          "to": "db",
          "label": "flush: DELETE",
          "kind": "ok",
          "note": "The DELETE runs at flush.",
          "vars": {
            "Row": "deleted"
          }
        }
      ]
    },
    {
      "name": "Classic mistake",
      "steps": [
        {
          "at": "detached",
          "label": "o.setStatus(PAID)",
          "kind": "warn",
          "note": "Changing a detached object does nothing to the database.",
          "vars": {
            "Database": "still PLACED"
          }
        },
        {
          "from": "detached",
          "to": "managed",
          "label": "o.getItems()",
          "kind": "err",
          "note": "Touching a lazy collection on a detached entity throws LazyInitializationException.",
          "vars": {
            "Error": "LazyInitializationException"
          }
        }
      ]
    }
  ]
};
