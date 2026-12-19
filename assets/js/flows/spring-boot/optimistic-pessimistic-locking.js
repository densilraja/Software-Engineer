FLOWS["spring-boot/optimistic-pessimistic-locking"] = {
  "title": "Two customers, one last Chicken Biryani: @Version vs SELECT FOR UPDATE",
  "nodes": [
    {
      "id": "t1",
      "label": "Buyer A tx",
      "icon": "🧑",
      "x": 110,
      "y": 120
    },
    {
      "id": "t2",
      "label": "Buyer B tx",
      "icon": "👩",
      "x": 110,
      "y": 380
    },
    {
      "id": "row",
      "label": "product 42",
      "sub": "stock=1, version=5",
      "icon": "📦",
      "w": 180,
      "x": 500,
      "y": 250
    },
    {
      "id": "lock",
      "label": "Row lock",
      "sub": "FOR UPDATE",
      "icon": "🔒",
      "x": 500,
      "y": 450,
      "w": 140
    },
    {
      "id": "ok",
      "label": "Sold",
      "icon": "✅",
      "x": 870,
      "y": 120,
      "w": 120
    },
    {
      "id": "fail",
      "label": "Conflict / out of stock",
      "icon": "⛔",
      "w": 190,
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Optimistic (@Version)",
      "steps": [
        {
          "from": "t1",
          "to": "row",
          "label": "read stock=1, v5",
          "note": "The kitchen has 1 Chicken Biryani left. Ravi's checkout reads stock=1 with version 5. No lock is taken.",
          "vars": {
            "Ravi_sees": "stock 1, v5"
          }
        },
        {
          "from": "t2",
          "to": "row",
          "label": "read stock=1, v5",
          "note": "Read stock=1, v5",
          "vars": {
            "Priya_sees": "stock 1, v5"
          }
        },
        {
          "from": "t1",
          "to": "row",
          "label": "UPDATE … SET v=6 WHERE v=5 → 1 row",
          "kind": "ok",
          "note": "A commits first and the version becomes 6.",
          "code": "UPDATE product SET stock=0, version=6\nWHERE id=42 AND version=5",
          "vars": {
            "Stock": "0",
            "Version": "6"
          }
        },
        {
          "from": "t1",
          "to": "ok",
          "label": "commit",
          "kind": "ok",
          "note": "Commit",
          "vars": {
            "Ravi": "got the Biryani"
          }
        },
        {
          "from": "t2",
          "to": "row",
          "label": "UPDATE … WHERE v=5 → 0 rows",
          "kind": "err",
          "note": "The version no longer matches.",
          "vars": {
            "Priya_update": "0 rows"
          }
        },
        {
          "from": "t2",
          "to": "fail",
          "label": "OptimisticLockException → retry",
          "kind": "warn",
          "note": "B retries, sees stock=0 and reports out of stock.",
          "vars": {
            "Priya": "sees \"sold out\" after retry"
          }
        }
      ]
    },
    {
      "name": "Pessimistic (FOR UPDATE)",
      "steps": [
        {
          "from": "t1",
          "to": "lock",
          "label": "SELECT … FOR UPDATE",
          "note": "@Lock(PESSIMISTIC_WRITE) locks the row in the database.",
          "vars": {
            "Lock": "held by Ravi"
          }
        },
        {
          "from": "t2",
          "to": "lock",
          "label": "SELECT … FOR UPDATE (blocks)",
          "kind": "warn",
          "note": "B waits, up to the lock timeout.",
          "vars": {
            "Priya": "waiting"
          }
        },
        {
          "from": "t1",
          "to": "row",
          "label": "stock 1 → 0, commit",
          "kind": "ok",
          "note": "A updates and commits, which releases the lock.",
          "vars": {
            "Stock": "0, lock released"
          }
        },
        {
          "from": "t1",
          "to": "ok",
          "label": "sold",
          "kind": "ok",
          "note": "Sold",
          "vars": {
            "Ravi": "got the Biryani"
          }
        },
        {
          "from": "lock",
          "to": "t2",
          "label": "lock granted, reads stock=0",
          "note": "B now sees the committed value.",
          "vars": {
            "Priya_sees": "stock 0"
          }
        },
        {
          "from": "t2",
          "to": "fail",
          "label": "out of stock",
          "kind": "ok",
          "note": "Correct result with no retry, at the cost of blocking.",
          "vars": {
            "Priya": "sold out, no retry"
          }
        }
      ]
    }
  ]
};
