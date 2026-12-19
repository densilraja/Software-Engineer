FLOWS["zepto-platform/db-performance"] = {
  "title": "200 requests, 20 connections",
  "nodes": [
    {
      "id": "users",
      "label": "200 requests",
      "sub": "Tomcat threads",
      "icon": "👥",
      "x": 100,
      "y": 260
    },
    {
      "id": "pool",
      "label": "Hikari pool",
      "sub": "20 connections",
      "icon": "🏊",
      "x": 360,
      "y": 260
    },
    {
      "id": "tx",
      "label": "Short transactions",
      "sub": "ms each",
      "icon": "⚙️",
      "x": 620,
      "y": 120
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "4 cores",
      "icon": "🗄️",
      "x": 880,
      "y": 260
    },
    {
      "id": "slow",
      "label": "Slow code",
      "sub": "HTTP inside tx",
      "icon": "🐢",
      "x": 620,
      "y": 420
    },
    {
      "id": "graf",
      "label": "Grafana",
      "sub": "hikari active",
      "icon": "📊",
      "x": 360,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Healthy",
      "steps": [
        {
          "from": "users",
          "to": "pool",
          "label": "borrow connection",
          "note": "Each request thread asks the pool for a connection."
        },
        {
          "from": "pool",
          "to": "tx",
          "label": "20 in use",
          "note": "Transactions finish in milliseconds and return connections quickly."
        },
        {
          "from": "tx",
          "to": "db",
          "label": "indexed queries",
          "note": "Index lookups, batch fetches, no N+1.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "A slow call inside a transaction",
      "steps": [
        {
          "from": "slow",
          "to": "pool",
          "label": "holds connection 3 s",
          "note": "Someone calls an external API inside @Transactional.",
          "kind": "err"
        },
        {
          "from": "users",
          "to": "pool",
          "label": "wait... 5 s timeout",
          "note": "Other requests queue for a connection and start failing after 5 seconds.",
          "kind": "warn"
        },
        {
          "from": "pool",
          "to": "graf",
          "label": "active = 20, pending high",
          "note": "The Hikari panel shows the pool saturated; leak detection logs the culprit's stack trace."
        },
        {
          "at": "tx",
          "label": "move the call out",
          "note": "Fix: call the gateway between two short transactions, as createPayment does.",
          "kind": "ok"
        }
      ]
    }
  ]
};
