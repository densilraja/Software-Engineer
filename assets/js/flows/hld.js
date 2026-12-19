FLOWS["hld"] = {
  "title": "A link shortener during a viral tweet: write path, read path, a server dying",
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
      "name": "Write and async work",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "POST /shorten",
          "note": "A creator shortens the link to her new video.",
          "vars": {
            "Short_code": "-",
            "Cache": "-",
            "Servers_up": "2"
          }
        },
        {
          "from": "lb",
          "to": "app2",
          "label": "least connections",
          "note": "App server 2 is less busy, so it handles the write."
        },
        {
          "at": "app2",
          "label": "base62(next id) = aZ3k",
          "note": "A unique id from a counter range becomes a short code.",
          "vars": {
            "Short_code": "aZ3k"
          }
        },
        {
          "from": "app2",
          "to": "primary",
          "label": "INSERT",
          "note": "Writes go to the primary database."
        },
        {
          "from": "primary",
          "to": "replica",
          "label": "replicate",
          "note": "Replicas copy it a few milliseconds later."
        },
        {
          "from": "app2",
          "to": "queue",
          "label": "UrlCreated event",
          "note": "Slow extras (preview image, analytics setup) go to a queue."
        },
        {
          "from": "app2",
          "to": "user",
          "label": "201 sho.rt/aZ3k",
          "note": "She gets her link in 30 ms.",
          "kind": "ok"
        },
        {
          "from": "queue",
          "to": "worker",
          "label": "consume",
          "note": "Workers do the extras in the background."
        }
      ]
    },
    {
      "name": "Read (the link goes viral)",
      "steps": [
        {
          "from": "user",
          "to": "dns",
          "label": "GET /aZ3k",
          "note": "She tweets it. 50,000 people click in the first minute.",
          "vars": {
            "Clicks_per_min": "50,000",
            "Cache": "empty"
          }
        },
        {
          "from": "dns",
          "to": "lb",
          "label": "forward",
          "note": "DNS sends each user to the nearest edge, then to the load balancer."
        },
        {
          "from": "lb",
          "to": "app1",
          "label": "round robin",
          "note": "App servers keep no session state, so any server can answer."
        },
        {
          "from": "app1",
          "to": "cache",
          "label": "GET aZ3k",
          "note": "Try the cache first."
        },
        {
          "from": "cache",
          "to": "app1",
          "label": "miss",
          "note": "The very first click is a miss."
        },
        {
          "from": "app1",
          "to": "replica",
          "label": "SELECT long_url",
          "note": "Read from a replica, not the busy primary."
        },
        {
          "from": "replica",
          "to": "app1",
          "label": "https://video...",
          "note": "Found."
        },
        {
          "from": "app1",
          "to": "cache",
          "label": "SET aZ3k TTL 24h",
          "note": "Cache it.",
          "vars": {
            "Cache": "filled"
          }
        },
        {
          "from": "app1",
          "to": "user",
          "label": "301 redirect",
          "note": "The other 49,999 clicks are served from memory in about 1 ms.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Server failure",
      "steps": [
        {
          "at": "app1",
          "label": "crash",
          "note": "App server 1 runs out of memory.",
          "kind": "err",
          "vars": {
            "Servers_up": "1"
          }
        },
        {
          "from": "lb",
          "to": "app1",
          "label": "health check fails",
          "note": "3 failed checks in a row."
        },
        {
          "at": "lb",
          "label": "remove from pool",
          "note": "No more traffic goes to it."
        },
        {
          "from": "user",
          "to": "lb",
          "label": "GET /aZ3k",
          "note": "Clicks keep coming."
        },
        {
          "from": "lb",
          "to": "app2",
          "label": "all traffic",
          "note": "Server 2 serves everyone while autoscaling starts a replacement.",
          "kind": "ok"
        }
      ]
    }
  ]
};
