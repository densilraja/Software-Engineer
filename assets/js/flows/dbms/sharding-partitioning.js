FLOWS["dbms/sharding-partitioning"] = {
  "title": "Routing by shard key, and a scatter-gather query",
  "nodes": [
    {
      "id": "app",
      "label": "Order service",
      "sub": "",
      "icon": "🖥️",
      "x": 100,
      "y": 250
    },
    {
      "id": "router",
      "label": "Shard router",
      "sub": "hash(customer_id) % 3",
      "icon": "🧭",
      "w": 200,
      "x": 380,
      "y": 250
    },
    {
      "id": "s0",
      "label": "Shard 0",
      "sub": "customers …0",
      "icon": "🗄️",
      "x": 750,
      "y": 80
    },
    {
      "id": "s1",
      "label": "Shard 1",
      "sub": "customers …1",
      "icon": "🗄️",
      "x": 750,
      "y": 250
    },
    {
      "id": "s2",
      "label": "Shard 2",
      "sub": "customers …2",
      "icon": "🗄️",
      "x": 750,
      "y": 420
    },
    {
      "id": "merge",
      "label": "Merge",
      "sub": "sort + limit",
      "icon": "🧩",
      "x": 380,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Single-shard query",
      "steps": [
        {
          "from": "app",
          "to": "router",
          "label": "orders of customer 4217",
          "note": "The query includes the shard key."
        },
        {
          "at": "router",
          "label": "hash(4217) % 3 = 1",
          "note": "The router computes the shard deterministically.",
          "vars": {
            "Shard": "1"
          }
        },
        {
          "from": "router",
          "to": "s1",
          "label": "SELECT … WHERE customer_id=4217",
          "kind": "ok",
          "note": "Only one shard is touched: fast and scalable.",
          "vars": {
            "Shards_touched": "1"
          }
        },
        {
          "from": "s1",
          "to": "app",
          "label": "rows",
          "kind": "ok",
          "note": "Orders and order items are co-located by customer_id.",
          "vars": {
            "Orders": "Ravi's 27 orders"
          }
        }
      ]
    },
    {
      "name": "Scatter-gather",
      "steps": [
        {
          "from": "app",
          "to": "router",
          "label": "top 10 orders today (no shard key)",
          "kind": "warn",
          "note": "The query can't be routed to a single shard."
        },
        {
          "from": "router",
          "to": [
            "s0",
            "s1",
            "s2"
          ],
          "label": "fan out",
          "note": "Every shard must be queried.",
          "vars": {
            "Shards_touched": "3"
          }
        },
        {
          "from": "s0",
          "to": "merge",
          "label": "local top 10",
          "note": "Each shard returns its partial result."
        },
        {
          "from": "s2",
          "to": "merge",
          "label": "local top 10",
          "note": "The slowest shard decides latency.",
          "vars": {
            "Slowest": "shard 2"
          }
        },
        {
          "from": "merge",
          "to": "app",
          "label": "global top 10",
          "kind": "ok",
          "note": "Works, but costs N queries.",
          "vars": {
            "Result": "top 10 orders today"
          }
        }
      ]
    }
  ]
};
