FLOWS["dbms/isolation-levels"] = {
  "title": "A sales report runs while Ravi's wallet is charged",
  "nodes": [
    {
      "id": "t1",
      "label": "T1 (report)",
      "sub": "reads balance twice",
      "icon": "📊",
      "w": 170,
      "x": 130,
      "y": 110
    },
    {
      "id": "t2",
      "label": "T2 (payment)",
      "sub": "updates balance",
      "icon": "💸",
      "w": 170,
      "x": 130,
      "y": 400
    },
    {
      "id": "row",
      "label": "acc #1",
      "sub": "balance 1000",
      "icon": "🧾",
      "x": 500,
      "y": 250
    },
    {
      "id": "snap",
      "label": "T1 snapshot",
      "sub": "taken at first read",
      "icon": "📸",
      "w": 170,
      "x": 840,
      "y": 110
    },
    {
      "id": "dirty",
      "label": "Uncommitted 500",
      "sub": "T2 in progress",
      "icon": "🫥",
      "w": 170,
      "x": 840,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Read Committed",
      "steps": [
        {
          "from": "t1",
          "to": "row",
          "label": "SELECT → 1000",
          "note": "T1 reads the committed value.",
          "vars": {
            "Report_sees": "₹1000"
          }
        },
        {
          "from": "t2",
          "to": "dirty",
          "label": "UPDATE → 500 (not committed)",
          "note": "T2 changes the row.",
          "vars": {
            "Wallet": "₹500 (not committed)"
          }
        },
        {
          "from": "t1",
          "to": "row",
          "label": "SELECT → 1000",
          "kind": "ok",
          "note": "No dirty read: T1 can't see uncommitted data.",
          "vars": {
            "Report_sees": "₹1000"
          }
        },
        {
          "from": "t2",
          "to": "row",
          "label": "COMMIT",
          "note": "T2's change becomes visible.",
          "vars": {
            "Wallet": "₹500 (committed)"
          }
        },
        {
          "from": "t1",
          "to": "row",
          "label": "SELECT → 500",
          "kind": "err",
          "note": "Non-repeatable read: the same row changed inside T1.",
          "vars": {
            "Report_sees": "₹500 (changed mid-report)"
          }
        }
      ]
    },
    {
      "name": "Repeatable Read",
      "steps": [
        {
          "from": "t1",
          "to": "snap",
          "label": "first read: snapshot",
          "note": "T1 gets one snapshot for the whole transaction (MVCC).",
          "vars": {
            "Snapshot": "taken"
          }
        },
        {
          "from": "t2",
          "to": "row",
          "label": "UPDATE 500; COMMIT",
          "note": "T2 commits a new row version.",
          "vars": {
            "Wallet": "₹500 (committed)"
          }
        },
        {
          "from": "t1",
          "to": "snap",
          "label": "SELECT → 1000",
          "kind": "ok",
          "note": "T1 keeps seeing its snapshot: a consistent report.",
          "vars": {
            "Report_sees": "₹1000 (consistent)"
          }
        },
        {
          "from": "t1",
          "to": "row",
          "label": "UPDATE same row?",
          "kind": "warn",
          "note": "If T1 tries to update the row T2 changed, PostgreSQL raises a serialization failure and T1 must retry.",
          "vars": {
            "Result": "serialization error, retry"
          }
        }
      ]
    }
  ]
};
