FLOWS["zepto-platform"] = {
  "title": "Shared machinery around every request",
  "nodes": [
    {
      "id": "req",
      "label": "Request",
      "sub": "/api/v1",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "rate",
      "label": "Rate limiter",
      "sub": "Redis Lua",
      "icon": "🚦",
      "x": 320,
      "y": 100
    },
    {
      "id": "sec",
      "label": "Security",
      "sub": "JWT, headers",
      "icon": "🛡️",
      "x": 320,
      "y": 260
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "business logic",
      "icon": "⚙️",
      "x": 560,
      "y": 260
    },
    {
      "id": "cache",
      "label": "Redis cache",
      "sub": "5-10 min TTL",
      "icon": "⚡",
      "x": 800,
      "y": 100
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "source of truth",
      "icon": "🗄️",
      "x": 800,
      "y": 260
    },
    {
      "id": "async",
      "label": "Events + outbox",
      "sub": "retries",
      "icon": "📨",
      "x": 800,
      "y": 420
    },
    {
      "id": "obs",
      "label": "Logs + metrics",
      "sub": "traceId",
      "icon": "📈",
      "x": 560,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Normal day",
      "steps": [
        {
          "from": "req",
          "to": "rate",
          "label": "count request",
          "note": "The limiter counts this IP for this endpoint in Redis."
        },
        {
          "from": "rate",
          "to": "sec",
          "label": "allowed",
          "note": "Under the limit, so the request continues."
        },
        {
          "from": "sec",
          "to": "svc",
          "label": "authenticated",
          "note": "JWT checked, role and ownership enforced."
        },
        {
          "from": "svc",
          "to": "cache",
          "label": "read-through",
          "note": "Catalogue reads are served from Redis when cached.",
          "kind": "ok"
        },
        {
          "from": "svc",
          "to": "db",
          "label": "write",
          "note": "Writes always go to MySQL in a transaction."
        },
        {
          "from": "svc",
          "to": "async",
          "label": "after commit",
          "note": "Emails and refunds run later, with retries."
        },
        {
          "from": "svc",
          "to": "obs",
          "label": "metrics + logs",
          "note": "Every log line has the traceId; counters feed Grafana."
        }
      ]
    },
    {
      "name": "Redis is down",
      "steps": [
        {
          "from": "svc",
          "to": "cache",
          "label": "connection refused",
          "note": "Redis is unreachable.",
          "kind": "err"
        },
        {
          "from": "svc",
          "to": "db",
          "label": "fall back to MySQL",
          "note": "The cache error handler logs a warning and the read goes to the database. Slower, still correct.",
          "kind": "ok"
        },
        {
          "from": "rate",
          "to": "sec",
          "label": "local Bucket4j",
          "note": "The rate limiter also falls back to in-memory buckets.",
          "kind": "warn"
        }
      ]
    }
  ]
};
