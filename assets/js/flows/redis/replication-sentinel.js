FLOWS["redis/replication-sentinel"] = {
  "title": "Async replication and Sentinel failover",
  "nodes": [
    {
      "id": "app",
      "label": "App",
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
          "label": "SET cart:42 …",
          "note": "Writes go to the primary."
        },
        {
          "from": "p",
          "to": "r1",
          "label": "stream command (async)",
          "note": "Replicas receive the write stream."
        },
        {
          "from": "p",
          "to": "r2",
          "label": "stream command (async)",
          "kind": "ok",
          "note": "The client already got OK before replicas applied it."
        }
      ]
    },
    {
      "name": "Failover",
      "steps": [
        {
          "at": "p",
          "label": "primary dies",
          "kind": "err",
          "note": "Primary dies"
        },
        {
          "from": "sen",
          "to": "p",
          "label": "no PING reply 5s → ODOWN",
          "kind": "warn",
          "note": "Quorum of Sentinels agree the primary is down."
        },
        {
          "from": "sen",
          "to": "r1",
          "label": "REPLICAOF NO ONE",
          "note": "Leader Sentinel promotes the most up-to-date replica."
        },
        {
          "from": "r2",
          "to": "r1",
          "label": "re-point to new primary",
          "note": "Other replicas follow the new primary."
        },
        {
          "from": "app",
          "to": "sen",
          "label": "get-master-addr-by-name",
          "note": "Get-master-addr-by-name"
        },
        {
          "from": "app",
          "to": "r1",
          "label": "writes resume",
          "kind": "ok",
          "note": "Unreplicated writes from the old primary may be lost (async)."
        }
      ]
    }
  ]
};
