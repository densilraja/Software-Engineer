FLOWS["redis/replication-sentinel"] = {
  "title": "Ravi's cart survives a Redis primary failure",
  "nodes": [
    {
      "id": "app",
      "label": "cart-service",
      "sub": "asks Sentinel",
      "icon": "☕",
      "x": 100,
      "y": 250
    },
    {
      "id": "p",
      "label": "Primary",
      "sub": "10.0.1.10",
      "icon": "👑",
      "x": 400,
      "y": 120
    },
    {
      "id": "r1",
      "label": "Replica 1",
      "sub": "10.0.2.10",
      "icon": "📋",
      "x": 700,
      "y": 120
    },
    {
      "id": "r2",
      "label": "Replica 2",
      "sub": "10.0.3.10",
      "icon": "📋",
      "x": 700,
      "y": 300
    },
    {
      "id": "sen",
      "label": "Sentinels ×3",
      "sub": "quorum 2",
      "icon": "👀",
      "w": 160,
      "x": 400,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Replication",
      "steps": [
        {
          "from": "app",
          "to": "p",
          "label": "HSET cart:ravi biryani 2",
          "note": "Writes go to the primary.",
          "vars": {
            "Primary": "P",
            "cart_ravi": "2 biryani"
          }
        },
        {
          "from": "p",
          "to": "r1",
          "label": "stream the write",
          "note": "Replicas receive the change a moment later."
        },
        {
          "from": "p",
          "to": "r2",
          "label": "stream the write",
          "note": "Ravi already got OK before the replicas applied it."
        }
      ]
    },
    {
      "name": "Failover",
      "steps": [
        {
          "at": "p",
          "label": "primary dies",
          "note": "The primary's VM fails.",
          "kind": "err",
          "vars": {
            "Primary": "down"
          }
        },
        {
          "from": "sen",
          "to": "p",
          "label": "no reply for 5 s",
          "note": "A quorum of Sentinels agree it is down."
        },
        {
          "from": "sen",
          "to": "r1",
          "label": "REPLICAOF NO ONE",
          "note": "The most up to date replica is promoted.",
          "vars": {
            "Primary": "R1"
          }
        },
        {
          "from": "r2",
          "to": "r1",
          "label": "follow new primary",
          "note": "The other replica follows it."
        },
        {
          "from": "app",
          "to": "sen",
          "label": "where is the primary?",
          "note": "cart-service asks Sentinel."
        },
        {
          "from": "app",
          "to": "r1",
          "label": "writes resume",
          "note": "Ravi's cart is there. A write from the last split second before the crash could be lost, because replication is async.",
          "kind": "ok"
        }
      ]
    }
  ]
};
