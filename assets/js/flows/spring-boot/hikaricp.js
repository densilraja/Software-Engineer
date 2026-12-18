FLOWS["spring-boot/hikaricp"] = {
  "title": "HikariCP: borrow, use, return and wait when the pool is empty",
  "groups": [
    {
      "label": "HikariCP pool (max 3)",
      "x": 330,
      "y": 60,
      "w": 300,
      "h": 400
    }
  ],
  "nodes": [
    {
      "id": "r1",
      "label": "Request 1",
      "icon": "📨",
      "x": 110,
      "y": 100,
      "w": 130
    },
    {
      "id": "r2",
      "label": "Request 2",
      "icon": "📨",
      "x": 110,
      "y": 230,
      "w": 130
    },
    {
      "id": "r4",
      "label": "Request 4",
      "sub": "waits",
      "icon": "⏳",
      "x": 110,
      "y": 380,
      "w": 130
    },
    {
      "id": "c1",
      "label": "conn #1",
      "sub": "idle",
      "icon": "🔗",
      "x": 480,
      "y": 120,
      "w": 130
    },
    {
      "id": "c2",
      "label": "conn #2",
      "sub": "idle",
      "icon": "🔗",
      "x": 480,
      "y": 250,
      "w": 130
    },
    {
      "id": "c3",
      "label": "conn #3",
      "sub": "in use",
      "icon": "🔗",
      "x": 480,
      "y": 380,
      "w": 130
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "max_connections 100",
      "icon": "🐘",
      "w": 180,
      "x": 850,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Borrow & return",
      "steps": [
        {
          "at": "db",
          "label": "pool opened 3 connections at startup",
          "note": "The expensive TCP + TLS + auth handshake happens once, not per request."
        },
        {
          "from": "r1",
          "to": "c1",
          "label": "getConnection() ~µs",
          "kind": "ok",
          "note": "The request borrows an idle connection instantly."
        },
        {
          "from": "c1",
          "to": "db",
          "label": "SELECT … / UPDATE …",
          "note": "Queries run over the already-open connection."
        },
        {
          "from": "c1",
          "to": "r1",
          "label": "close() → back to pool",
          "kind": "ok",
          "note": "Close() doesn't disconnect."
        },
        {
          "from": "r2",
          "to": "c1",
          "label": "reuse same connection",
          "kind": "ok",
          "note": "Request 2 gets the same physical connection."
        }
      ]
    },
    {
      "name": "Pool exhausted",
      "steps": [
        {
          "at": "c3",
          "label": "all 3 busy (slow queries)",
          "kind": "warn",
          "note": "Long transactions or an HTTP call inside @Transactional hold connections."
        },
        {
          "from": "r4",
          "to": "c3",
          "label": "wait up to connectionTimeout",
          "kind": "warn",
          "note": "Request 4 queues."
        },
        {
          "at": "r4",
          "label": "timeout → SQLTransientConnectionException",
          "kind": "err",
          "note": "After 3s it fails fast."
        },
        {
          "from": "c2",
          "to": "r4",
          "label": "connection freed → served",
          "kind": "ok",
          "note": "If one is returned in time, the waiting request gets it."
        }
      ]
    }
  ]
};
