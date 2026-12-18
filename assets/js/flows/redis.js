FLOWS["redis"] = {
  "title": "Redis as a cache, with persistence and replication",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "icon": "💻",
      "x": 90,
      "y": 260,
      "w": 120
    },
    {
      "id": "app",
      "label": "App server",
      "sub": "cache-aside",
      "icon": "🖥️",
      "x": 280,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis primary",
      "sub": "single-threaded loop",
      "icon": "⚡",
      "w": 175,
      "x": 540,
      "y": 140
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "source of truth",
      "icon": "🗄️",
      "kind": "db",
      "x": 540,
      "y": 400
    },
    {
      "id": "aof",
      "label": "AOF / RDB",
      "sub": "persistence",
      "icon": "💾",
      "x": 820,
      "y": 60
    },
    {
      "id": "replica",
      "label": "Replica",
      "sub": "read-only",
      "icon": "🪞",
      "x": 820,
      "y": 220
    },
    {
      "id": "sentinel",
      "label": "Sentinel",
      "sub": "failover",
      "icon": "👁️",
      "x": 820,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Cache-aside read",
      "steps": [
        {
          "from": "client",
          "to": "app",
          "label": "GET /product/7",
          "note": "A read request."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:7",
          "note": "Check the cache first."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "(nil) miss",
          "kind": "warn",
          "note": "Cache miss."
        },
        {
          "from": "app",
          "to": "db",
          "label": "SELECT … id=7",
          "note": "Fall back to the database."
        },
        {
          "from": "db",
          "to": "app",
          "label": "row",
          "note": "Data returned."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "SET product:7 … EX 600",
          "note": "Store with a TTL so stale data expires."
        },
        {
          "from": "app",
          "to": "client",
          "label": "200 (40 ms)",
          "kind": "ok",
          "note": "First request is slow."
        },
        {
          "from": "client",
          "to": "app",
          "label": "GET /product/7",
          "note": "Same request again."
        },
        {
          "from": "app",
          "to": "redis",
          "label": "GET product:7",
          "note": "Check cache."
        },
        {
          "from": "redis",
          "to": "app",
          "label": "hit",
          "kind": "ok",
          "note": "Served from memory."
        },
        {
          "from": "app",
          "to": "client",
          "label": "200 (2 ms)",
          "kind": "ok",
          "note": "On updates, write to the DB then DEL the key (invalidate) rather than updating both."
        }
      ]
    },
    {
      "name": "Durability & failover",
      "steps": [
        {
          "from": "app",
          "to": "redis",
          "label": "INCR views:7",
          "note": "A write."
        },
        {
          "from": "redis",
          "to": "aof",
          "label": "append to AOF",
          "note": "AOF logs every write (fsync every second by default)."
        },
        {
          "from": "redis",
          "to": "replica",
          "label": "replication stream",
          "note": "Async replication to replicas, which can serve reads."
        },
        {
          "at": "redis",
          "label": "primary down",
          "kind": "err",
          "note": "The primary crashes."
        },
        {
          "from": "sentinel",
          "to": "replica",
          "label": "SLAVEOF NO ONE",
          "kind": "warn",
          "note": "A quorum of Sentinels agrees the primary is down and promotes a replica."
        },
        {
          "from": "sentinel",
          "to": "app",
          "label": "new primary address",
          "kind": "ok",
          "note": "Clients ask Sentinel for the current primary."
        }
      ]
    }
  ]
};
