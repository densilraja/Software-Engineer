FLOWS["hld/consistency-models"] = {
  "title": "Reading Ravi's wallet balance from 3 replicas",
  "nodes": [
    {
      "id": "writer",
      "label": "Payment",
      "sub": "debit ₹100",
      "icon": "✍️",
      "x": 100,
      "y": 120
    },
    {
      "id": "reader",
      "label": "Ravi's app",
      "sub": "balance",
      "icon": "📱",
      "x": 100,
      "y": 390
    },
    {
      "id": "coord",
      "label": "Coordinator",
      "sub": "W=2, R=2",
      "icon": "🎛️",
      "w": 160,
      "x": 380,
      "y": 250
    },
    {
      "id": "r1",
      "label": "Replica 1",
      "sub": "v=101",
      "icon": "🗄️",
      "x": 720,
      "y": 80
    },
    {
      "id": "r2",
      "label": "Replica 2",
      "sub": "v=101",
      "icon": "🗄️",
      "x": 720,
      "y": 250
    },
    {
      "id": "r3",
      "label": "Replica 3",
      "sub": "v=100 (stale)",
      "icon": "🗄️",
      "w": 160,
      "x": 720,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Quorum (W + R > N)",
      "steps": [
        {
          "from": "writer",
          "to": "coord",
          "label": "balance 600 to 500",
          "note": "N = 3 copies of the data.",
          "vars": {
            "Latest": "₹500",
            "Answer": "-"
          }
        },
        {
          "from": "coord",
          "to": [
            "r1",
            "r2"
          ],
          "label": "write to 2",
          "note": "Replica 3 is slow right now."
        },
        {
          "from": "coord",
          "to": "writer",
          "label": "ok after 2 (W=2)",
          "note": "The write counts once 2 copies have it."
        },
        {
          "from": "reader",
          "to": "coord",
          "label": "read balance",
          "note": "Ravi opens his wallet."
        },
        {
          "from": "coord",
          "to": [
            "r2",
            "r3"
          ],
          "label": "ask 2 (R=2)",
          "note": "Even if replica 3 still says ₹600, 2 + 2 > 3 means at least one reply has ₹500."
        },
        {
          "from": "coord",
          "to": "reader",
          "label": "₹500 (newest)",
          "note": "The newest version wins and replica 3 is repaired in the background.",
          "kind": "ok",
          "vars": {
            "Answer": "₹500"
          }
        }
      ]
    },
    {
      "name": "Eventual (R=1)",
      "steps": [
        {
          "from": "reader",
          "to": "coord",
          "label": "read with R=1",
          "note": "The fastest setting.",
          "vars": {
            "Answer": "-"
          }
        },
        {
          "from": "coord",
          "to": "r3",
          "label": "ask the nearest",
          "note": "It happens to be the stale one."
        },
        {
          "from": "coord",
          "to": "reader",
          "label": "₹600",
          "note": "Wrong for a wallet. Fine for a like counter where a slightly old number does no harm.",
          "kind": "warn",
          "vars": {
            "Answer": "₹600 (stale)"
          }
        }
      ]
    }
  ]
};
