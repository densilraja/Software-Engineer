FLOWS["dbms/sequences-identity"] = {
  "title": "Sequences hand out unique IDs fast, and rollbacks leave gaps",
  "nodes": [
    {
      "id": "t1",
      "label": "Tx A",
      "icon": "🅰️",
      "x": 110,
      "y": 110
    },
    {
      "id": "t2",
      "label": "Tx B",
      "icon": "🅱️",
      "x": 110,
      "y": 390
    },
    {
      "id": "seq",
      "label": "order_seq",
      "sub": "next = 1001",
      "icon": "🔢",
      "x": 450,
      "y": 250
    },
    {
      "id": "tbl",
      "label": "orders",
      "sub": "ids: 1000, 1002…",
      "icon": "🗃️",
      "x": 800,
      "y": 110
    },
    {
      "id": "hib",
      "label": "Hibernate",
      "sub": "allocationSize 50",
      "icon": "🐻",
      "x": 800,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "Gaps",
      "steps": [
        {
          "from": "t1",
          "to": "seq",
          "label": "nextval → 1001",
          "note": "Each call gets a unique number with no locking of the table.",
          "vars": {
            "A_got": "1001"
          }
        },
        {
          "from": "t2",
          "to": "seq",
          "label": "nextval → 1002",
          "note": "Concurrent transactions never collide.",
          "vars": {
            "B_got": "1002"
          }
        },
        {
          "at": "t1",
          "label": "ROLLBACK",
          "kind": "err",
          "note": "Tx A fails."
        },
        {
          "at": "seq",
          "label": "1001 is NOT returned",
          "kind": "warn",
          "note": "Sequence values are never rolled back, so there's a gap.",
          "vars": {
            "Gap": "1001"
          }
        },
        {
          "from": "t2",
          "to": "tbl",
          "label": "INSERT id 1002, COMMIT",
          "kind": "ok",
          "note": "IDs are unique and increasing, not consecutive.",
          "vars": {
            "Saved": "order 1002"
          }
        }
      ]
    },
    {
      "name": "JPA allocation",
      "steps": [
        {
          "from": "hib",
          "to": "seq",
          "label": "nextval (INCREMENT BY 50)",
          "note": "One round trip reserves a block of 50 IDs.",
          "vars": {
            "Reserved": "ids 1051 to 1100"
          }
        },
        {
          "from": "hib",
          "to": "tbl",
          "label": "batch INSERT 50 rows with ids",
          "kind": "ok",
          "note": "IDs are known before insert, so JDBC batching works.",
          "vars": {
            "Inserted": "50 rows, 1 batch"
          }
        }
      ]
    }
  ]
};
