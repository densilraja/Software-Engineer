FLOWS["hld"] = {
  "title": "A scalable read/write path (URL shortener style)",
  "nodes": [
    {
      "id": "user",
      "label": "Users",
      "sub": "millions",
      "icon": "👥",
      "x": 90,
      "y": 260,
      "w": 130
    },
    {
      "id": "dns",
      "label": "DNS + CDN",
      "sub": "edge cache",
      "icon": "🌍",
      "x": 260,
      "y": 90
    },
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "L7 · health checks",
      "icon": "⚖️",
      "x": 290,
      "y": 260
    },
    {
      "id": "app1",
      "label": "App server 1",
      "sub": "stateless",
      "icon": "🖥️",
      "x": 500,
      "y": 170
    },
    {
      "id": "app2",
      "label": "App server 2",
      "sub": "stateless",
      "icon": "🖥️",
      "x": 500,
      "y": 350
    },
    {
      "id": "cache",
      "label": "Redis cache",
      "sub": "hot keys",
      "icon": "⚡",
      "x": 730,
      "y": 90
    },
    {
      "id": "primary",
      "label": "DB primary",
      "sub": "writes",
      "icon": "🗄️",
      "kind": "db",
      "x": 730,
      "y": 260
    },
    {
      "id": "replica",
      "label": "Read replica",
      "sub": "async copy",
      "icon": "🪞",
      "kind": "db",
      "x": 910,
      "y": 260,
      "w": 140
    },
    {
      "id": "queue",
      "label": "Queue",
      "sub": "Kafka",
      "icon": "📬",
      "x": 730,
      "y": 440
    },
    {
      "id": "worker",
      "label": "Analytics worker",
      "sub": "async",
      "icon": "📊",
      "x": 910,
      "y": 440,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Write + async work",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "POST /shorten",
          "note": "A write request."
        },
        {
          "from": "lb",
          "to": "app2",
          "label": "least connections",
          "note": "A different server handles it."
        },
        {
          "at": "app2",
          "label": "id = base62(counter)",
          "note": "Key generation: a distributed id (Snowflake or a range of counters per server) avoids collisions without coordination on every request."
        },
        {
          "from": "app2",
          "to": "primary",
          "label": "INSERT",
          "note": "Writes go to the primary."
        },
        {
          "from": "primary",
          "to": "replica",
          "label": "replicate",
          "slow": true,
          "note": "Async replication: higher availability and read scale, at the cost of eventual consistency (CAP/PACELC trade-off)."
        },
        {
          "from": "app2",
          "to": "queue",
          "label": "UrlCreated event",
          "note": "Slow, non-critical work is moved off the request path."
        },
        {
          "from": "app2",
          "to": "user",
          "label": "201 short.ly/aZ3k",
          "kind": "ok",
          "note": "User gets a fast response."
        },
        {
          "from": "queue",
          "to": "worker",
          "label": "consume",
          "note": "Workers process analytics at their own pace."
        }
      ]
    },
    {
      "name": "Read (cache hit/miss)",
      "steps": [
        {
          "from": "user",
          "to": "dns",
          "label": "GET /aZ3k",
          "note": "DNS routes the user to the nearest edge."
        },
        {
          "from": "dns",
          "to": "lb",
          "label": "forward",
          "note": "Dynamic requests reach the load balancer."
        },
        {
          "from": "lb",
          "to": "app1",
          "label": "round robin",
          "note": "App servers are stateless (sessions live in Redis or JWTs), so any server can handle any request and you scale horizontally by adding boxes."
        },
        {
          "from": "app1",
          "to": "cache",
          "label": "GET aZ3k",
          "note": "Cache-aside: try the cache first."
        },
        {
          "from": "cache",
          "to": "app1",
          "label": "miss",
          "kind": "warn",
          "note": "Not cached yet."
        },
        {
          "from": "app1",
          "to": "replica",
          "label": "SELECT long_url",
          "note": "Reads go to replicas to offload the primary."
        },
        {
          "from": "replica",
          "to": "app1",
          "label": "https://…",
          "kind": "ok",
          "note": "Found."
        },
        {
          "from": "app1",
          "to": "cache",
          "label": "SET aZ3k TTL 24h",
          "note": "Populate the cache so the next million reads are hits."
        },
        {
          "from": "app1",
          "to": "user",
          "label": "301 redirect",
          "kind": "ok",
          "note": "P99 latency stays low because the common path is memory only."
        }
      ]
    },
    {
      "name": "Server failure",
      "steps": [
        {
          "at": "app1",
          "label": "crash",
          "kind": "err",
          "note": "App server 1 dies."
        },
        {
          "from": "lb",
          "to": "app1",
          "label": "health check",
          "kind": "err",
          "note": "The load balancer's health check fails a few times in a row."
        },
        {
          "at": "lb",
          "label": "remove from pool",
          "note": "Traffic is no longer routed to the dead node."
        },
        {
          "from": "user",
          "to": "lb",
          "label": "GET /aZ3k",
          "note": "Users keep coming."
        },
        {
          "from": "lb",
          "to": "app2",
          "label": "all traffic",
          "kind": "ok",
          "note": "The surviving server handles it."
        }
      ]
    }
  ]
};
