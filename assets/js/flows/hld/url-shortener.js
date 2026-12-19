FLOWS["hld/url-shortener"] = {
  "title": "Shortening a sale link and serving a million clicks",
  "nodes": [
    {
      "id": "user",
      "label": "Client",
      "sub": "browser / app",
      "icon": "🧑",
      "x": 90,
      "y": 260
    },
    {
      "id": "lb",
      "label": "LB / CDN edge",
      "sub": "TLS, rate limit",
      "icon": "⚖️",
      "x": 270,
      "y": 260,
      "w": 150
    },
    {
      "id": "create",
      "label": "Create service",
      "sub": "POST /api/links",
      "icon": "✂️",
      "x": 500,
      "y": 90,
      "w": 170
    },
    {
      "id": "idgen",
      "label": "ID generator",
      "sub": "range allocator",
      "icon": "🆔",
      "x": 800,
      "y": 90,
      "w": 160
    },
    {
      "id": "redirect",
      "label": "Redirect service",
      "sub": "GET /{code}",
      "icon": "↪️",
      "x": 500,
      "y": 300,
      "w": 170
    },
    {
      "id": "cache",
      "label": "Redis",
      "sub": "code → url",
      "icon": "⚡",
      "x": 800,
      "y": 240
    },
    {
      "id": "db",
      "label": "Links DB",
      "sub": "Cassandra / DynamoDB",
      "icon": "🗄️",
      "x": 800,
      "y": 400,
      "w": 180
    },
    {
      "id": "kafka",
      "label": "Click events",
      "sub": "Kafka topic",
      "icon": "📨",
      "x": 500,
      "y": 460,
      "w": 150
    },
    {
      "id": "olap",
      "label": "Analytics store",
      "sub": "ClickHouse",
      "icon": "📊",
      "x": 220,
      "y": 460,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Shorten",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "POST {url}",
          "note": "A shop shortens its sale page link. Writes are about 1% of traffic.",
          "vars": {
            "Code": "-",
            "Clicks": "0"
          }
        },
        {
          "from": "lb",
          "to": "create",
          "label": "route",
          "note": "The edge checks the per user rate limit."
        },
        {
          "from": "create",
          "to": "idgen",
          "label": "next id",
          "note": "Each instance takes a block of 1,000 ids at a time, so no call per link."
        },
        {
          "at": "create",
          "label": "base62(id) = aZ3kP9",
          "note": "7 characters give 3.5 trillion codes.",
          "vars": {
            "Code": "aZ3kP9"
          }
        },
        {
          "from": "create",
          "to": "db",
          "label": "PUT code to url",
          "note": "Stored with the code as the key."
        },
        {
          "from": "create",
          "to": "user",
          "label": "201 sho.rt/aZ3kP9",
          "note": "The link goes into the SMS campaign.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Redirect",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "GET /aZ3kP9",
          "note": "1 million people tap the SMS link.",
          "vars": {
            "Clicks": "1,000,000"
          }
        },
        {
          "from": "lb",
          "to": "redirect",
          "label": "route",
          "note": "The redirect service is stateless and scales out."
        },
        {
          "from": "redirect",
          "to": "cache",
          "label": "GET aZ3kP9",
          "note": "Hot links are in Redis, about 1 ms."
        },
        {
          "from": "redirect",
          "to": "db",
          "label": "miss, read once",
          "note": "Only the first request goes to the database."
        },
        {
          "from": "redirect",
          "to": "kafka",
          "label": "click event",
          "note": "Click counting is async; users do not wait for it."
        },
        {
          "from": "redirect",
          "to": "user",
          "label": "302 Location",
          "note": "The shopper lands on the sale page.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Analytics",
      "steps": [
        {
          "from": "kafka",
          "to": "olap",
          "label": "batch insert",
          "note": "Click events are written in batches to an analytics store."
        },
        {
          "at": "olap",
          "label": "GROUP BY day, city",
          "note": "\"62% of clicks came from Bengaluru\" without touching the main database.",
          "kind": "ok"
        }
      ]
    }
  ]
};
