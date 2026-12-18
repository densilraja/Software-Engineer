FLOWS["hld/url-shortener"] = {
  "title": "Shorten a link, serve a redirect, count the click",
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
          "note": "A user submits a long URL. Writes are about 1% of traffic, so this path can be a little slower."
        },
        {
          "from": "lb",
          "to": "create",
          "label": "route",
          "note": "The edge checks the per-user rate limit, then routes to the create service."
        },
        {
          "from": "create",
          "to": "idgen",
          "label": "next id",
          "note": "Each create-service instance grabs a block of 1,000 ids at a time, so this is usually a local counter bump, not a network call."
        },
        {
          "at": "create",
          "label": "base62(id) → aZ3kP9",
          "note": "The numeric id is base62-encoded into a 7 character code. Unique id in, unique code out: no collision checks."
        },
        {
          "from": "create",
          "to": "db",
          "label": "PUT code → url",
          "kind": "ok",
          "note": "The mapping is stored with the code as the partition key, plus owner and expiry."
        },
        {
          "from": "create",
          "to": "user",
          "label": "201 sho.rt/aZ3kP9",
          "kind": "ok",
          "note": "The short link goes back to the user."
        }
      ]
    },
    {
      "name": "Redirect (cache hit and miss)",
      "steps": [
        {
          "from": "user",
          "to": "lb",
          "label": "GET /aZ3kP9",
          "note": "About 99% of traffic is redirects, so this path must be very fast."
        },
        {
          "from": "lb",
          "to": "redirect",
          "label": "route",
          "note": "The redirect service is stateless and scales horizontally."
        },
        {
          "from": "redirect",
          "to": "cache",
          "label": "GET aZ3kP9",
          "kind": "ok",
          "note": "Hot links are in Redis. Most requests end here in about a millisecond."
        },
        {
          "from": "redirect",
          "to": "db",
          "label": "miss → read",
          "kind": "warn",
          "note": "On a cache miss the service reads the database once and writes the result back to Redis with a TTL."
        },
        {
          "from": "redirect",
          "to": "kafka",
          "label": "click event",
          "note": "The click is published asynchronously. The user does not wait for analytics."
        },
        {
          "from": "redirect",
          "to": "user",
          "label": "302 Location",
          "kind": "ok",
          "note": "A 302 makes the browser come back every time, so every click is counted."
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
          "note": "A consumer reads click events in batches and writes them to a column store."
        },
        {
          "at": "olap",
          "label": "GROUP BY code, day",
          "kind": "ok",
          "note": "Dashboards query clicks per day, country and referrer without touching the redirect path."
        }
      ]
    }
  ]
};
