FLOWS["aws/cloudfront"] = {
  "title": "Dish photos and the app bundle served from the edge",
  "nodes": [
    {
      "id": "u1",
      "label": "User Delhi",
      "sub": "first visitor",
      "icon": "🧑",
      "x": 90,
      "y": 100
    },
    {
      "id": "u2",
      "label": "User Noida",
      "sub": "second visitor",
      "icon": "🧑",
      "x": 90,
      "y": 380
    },
    {
      "id": "edge",
      "label": "Edge (Delhi)",
      "sub": "TLS · WAF",
      "icon": "📍",
      "w": 160,
      "x": 350,
      "y": 240
    },
    {
      "id": "rec",
      "label": "Regional cache",
      "sub": "Mumbai",
      "icon": "🏬",
      "w": 160,
      "x": 600,
      "y": 100
    },
    {
      "id": "s3",
      "label": "S3 origin",
      "sub": "private + OAC",
      "icon": "🪣",
      "w": 160,
      "x": 860,
      "y": 100
    },
    {
      "id": "alb",
      "label": "ALB origin",
      "sub": "/api/*",
      "icon": "⚖️",
      "w": 160,
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Static assets",
      "steps": [
        {
          "from": "u1",
          "to": "edge",
          "label": "GET /app.3f9a.js",
          "note": "DNS sends the user to the nearest edge location.",
          "vars": {
            "Edge": "Delhi",
            "Status": "-"
          }
        },
        {
          "at": "edge",
          "label": "MISS",
          "kind": "warn",
          "note": "Nobody near Delhi has asked for this file yet.",
          "vars": {
            "Status": "MISS"
          }
        },
        {
          "from": "edge",
          "to": "rec",
          "label": "MISS",
          "kind": "warn",
          "note": "The regional edge cache is checked next."
        },
        {
          "from": "rec",
          "to": "s3",
          "label": "GET (signed by OAC)",
          "note": "Only CloudFront is allowed to read the private bucket."
        },
        {
          "from": "s3",
          "to": "edge",
          "label": "200 · max-age=1y",
          "kind": "ok",
          "note": "The object is stored in both caches on the way back.",
          "vars": {
            "Cached": "edge + regional"
          }
        },
        {
          "from": "u2",
          "to": "edge",
          "label": "GET /app.3f9a.js",
          "note": "A nearby user asks for the same file."
        },
        {
          "from": "edge",
          "to": "u2",
          "label": "HIT in 8 ms",
          "kind": "ok",
          "note": "Served from the edge; the origin is not touched.",
          "vars": {
            "Status": "HIT",
            "Time": "8 ms"
          }
        }
      ]
    },
    {
      "name": "API behavior",
      "steps": [
        {
          "from": "u1",
          "to": "edge",
          "label": "POST /api/orders",
          "note": "The /api/* behavior uses CachingDisabled and forwards auth headers.",
          "vars": {
            "Path": "/api/orders"
          }
        },
        {
          "at": "edge",
          "label": "WAF: allow",
          "kind": "ok",
          "note": "WAF rules block SQL injection and rate-limit abusive IPs at the edge."
        },
        {
          "from": "edge",
          "to": "alb",
          "label": "forward over AWS backbone",
          "note": "The request travels on AWS's network instead of the public internet."
        },
        {
          "from": "alb",
          "to": "edge",
          "label": "201 Created",
          "kind": "ok",
          "note": "Responses are not cached, but TLS and routing are still faster.",
          "vars": {
            "Status": "201 (not cached)"
          }
        }
      ]
    }
  ]
};
