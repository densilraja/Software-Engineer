FLOWS["hld/url-shortener"] = {
  "title": "Creating a short link and serving a redirect",
  "nodes": [
    {
      "id": "user",
      "label": "Client",
      "sub": "",
      "icon": "🧑",
      "x": 90,
      "y": 250
    },
    {
      "id": "lb",
      "label": "LB / edge",
      "sub": "",
      "icon": "⚖️",
      "x": 290,
      "y": 250
    },
    {
      "id": "create",
      "label": "Create service",
      "sub": "POST /api/links",
      "icon": "✂️",
      "w": 170,
      "x": 520,
      "y": 80
    },
    {
      "id": "idgen",
      "label": "ID generator",
      "sub": "Snowflake",
      "icon": "🆔",
      "w": 160,
      "x": 800,
      "y": 80
    },
    {
      "id": "redirect",
      "label": "Redirect service",
      "sub": "GET /{code}",
      "icon": "↪️",
      "w": 170,
      "x": 520,
      "y": 330
    },
    {
      "id": "cache",
      "label": "Redis",
      "sub": "code → url",
      "icon": "⚡",
      "x": 800,
      "y": 250
    },
    {
      "id": "db",
      "label": "Links DB",
      "sub": "code PK",
      "icon": "🗄️",
      "x": 800,
      "y": 420
    },
    {
      "id": "kafka",
      "label": "Click events",
      "sub": "Kafka → analytics",
      "icon": "📊",
      "w": 170,
      "x": 290,
      "y": 450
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
          "note": "A user submits a long URL."
        },
        {
          "from": "lb",
          "to": "create",
          "label": "route",
          "note": "Writes are only ~1% of traffic."
        },
        {
          "from": "create",
          "to": "idgen",
          "label": "next id",
          "note": "Unique 64-bit id, e.g."
        },
        {
          "at": "create",
          "label": "base62 → aZ3kP9",
          "note": "Encode to a short code (optionally scrambled to be unguessable)."
        },
        {
          "from": "create",
          "to": "db",
          "label": "INSERT (code, url)",
          "kind": "ok",
          "note": "Unique code guaranteed by the id generator."
        },
        {
          "from": "create",
          "to": "user",
          "label": "https://sho.rt/aZ3kP9",
          "kind": "ok",
          "note": "Returned to the user."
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
          "note": "Someone clicks the link."
        },
        {
          "from": "lb",
          "to": "redirect",
          "label": "route",
          "note": "Reads dominate: thousands per second."
        },
        {
          "from": "redirect",
          "to": "cache",
          "label": "GET aZ3kP9",
          "note": "Hot links are almost always cached."
        },
        {
          "from": "cache",
          "to": "redirect",
          "label": "hit → long URL",
          "kind": "ok",
          "note": "Sub-millisecond lookup; on a miss read the DB and populate."
        },
        {
          "from": "redirect",
          "to": "kafka",
          "label": "click event (async)",
          "note": "Analytics never slow the redirect."
        },
        {
          "from": "redirect",
          "to": "user",
          "label": "302 Location: long URL",
          "kind": "ok",
          "note": "The browser follows the redirect."
        }
      ]
    }
  ]
};
