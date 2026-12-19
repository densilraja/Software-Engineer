FLOWS["kafka/consumer-groups"] = {
  "title": "Billing reads order events with 2 workers, then one crashes",
  "nodes": [
    {
      "id": "p0",
      "label": "P0",
      "icon": "📜",
      "x": 120,
      "y": 70,
      "w": 100
    },
    {
      "id": "p1",
      "label": "P1",
      "icon": "📜",
      "x": 120,
      "y": 180,
      "w": 100
    },
    {
      "id": "p2",
      "label": "P2",
      "icon": "📜",
      "x": 120,
      "y": 290,
      "w": 100
    },
    {
      "id": "p3",
      "label": "P3",
      "icon": "📜",
      "x": 120,
      "y": 400,
      "w": 100
    },
    {
      "id": "coord",
      "label": "Group coordinator",
      "sub": "broker",
      "icon": "🧭",
      "w": 180,
      "x": 450,
      "y": 250
    },
    {
      "id": "c1",
      "label": "billing-1",
      "sub": "invoices",
      "icon": "📥",
      "x": 800,
      "y": 110
    },
    {
      "id": "c2",
      "label": "billing-2",
      "sub": "invoices",
      "icon": "📥",
      "x": 800,
      "y": 270
    },
    {
      "id": "an",
      "label": "analytics-1",
      "sub": "dashboard",
      "icon": "📊",
      "w": 180,
      "x": 800,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Share the work",
      "steps": [
        {
          "from": "c1",
          "to": "coord",
          "label": "join group billing",
          "note": "Both billing workers use group.id billing.",
          "vars": {
            "Members": "1"
          }
        },
        {
          "from": "c2",
          "to": "coord",
          "label": "join group billing",
          "note": "Now there are 2 members.",
          "vars": {
            "Members": "2"
          }
        },
        {
          "from": "p0",
          "to": "c1",
          "label": "P0, P1 to billing-1",
          "note": "Each partition goes to exactly one worker, so no invoice is created twice."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "P2, P3 to billing-2",
          "note": "4 partitions, 2 workers, 2 each. Orders for one customer stay in order."
        },
        {
          "from": "p0",
          "to": "an",
          "label": "all partitions",
          "note": "The analytics group gets every event too, for its live orders dashboard.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Worker crash at 9 PM",
      "steps": [
        {
          "at": "c2",
          "label": "no heartbeat",
          "note": "billing-2 stops sending heartbeats.",
          "kind": "err",
          "vars": {
            "Members": "1",
            "Lag_P2_P3": "900"
          }
        },
        {
          "from": "coord",
          "to": "c1",
          "label": "rebalance: take P2, P3",
          "note": "With cooperative-sticky only the orphaned partitions move. billing-1 keeps working on P0 and P1 during the change."
        },
        {
          "from": "p2",
          "to": "c1",
          "label": "resume from committed offsets",
          "note": "billing-1 continues where billing-2 last committed. A few orders may be processed twice, so invoice creation must be idempotent.",
          "kind": "ok",
          "vars": {
            "Lag_P2_P3": "0"
          }
        }
      ]
    }
  ]
};
