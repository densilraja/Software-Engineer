FLOWS["kafka/consumer-groups"] = {
  "title": "Group shares partitions; a crash triggers a rebalance",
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
      "sub": "P0, P1",
      "icon": "📥",
      "x": 800,
      "y": 110
    },
    {
      "id": "c2",
      "label": "billing-2",
      "sub": "P2, P3",
      "icon": "📥",
      "x": 800,
      "y": 270
    },
    {
      "id": "an",
      "label": "analytics-1",
      "sub": "other group: P0–P3",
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
          "note": "Consumers with the same group.id join one group."
        },
        {
          "from": "c2",
          "to": "coord",
          "label": "join group billing",
          "note": "Join group billing"
        },
        {
          "from": "p0",
          "to": "c1",
          "label": "P0, P1 → billing-1",
          "note": "Each partition is owned by exactly one consumer in the group."
        },
        {
          "from": "p2",
          "to": "c2",
          "label": "P2, P3 → billing-2",
          "kind": "ok",
          "note": "Work is split; ordering per partition holds."
        },
        {
          "from": "p0",
          "to": "an",
          "label": "all partitions",
          "kind": "ok",
          "note": "A different group gets its own full copy of the stream."
        }
      ]
    },
    {
      "name": "Consumer crash",
      "steps": [
        {
          "at": "c2",
          "label": "no heartbeat (session timeout)",
          "kind": "err",
          "note": "Billing-2 dies."
        },
        {
          "from": "coord",
          "to": "c1",
          "label": "rebalance: assign P2, P3",
          "kind": "warn",
          "note": "With cooperative-sticky only the orphaned partitions move."
        },
        {
          "from": "p2",
          "to": "c1",
          "label": "resume from committed offsets",
          "kind": "ok",
          "note": "Billing-1 continues where billing-2 last committed (possible re-processing)."
        }
      ]
    }
  ]
};
