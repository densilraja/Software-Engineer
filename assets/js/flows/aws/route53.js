FLOWS["aws/route53"] = {
  "title": "api.foodapp.in fails over from Mumbai to Singapore",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "user in Chennai",
      "icon": "🧑",
      "x": 90,
      "y": 120
    },
    {
      "id": "resolver",
      "label": "ISP resolver",
      "sub": "caches by TTL",
      "icon": "🗄️",
      "w": 160,
      "x": 90,
      "y": 360
    },
    {
      "id": "root",
      "label": "Root / .com",
      "sub": "delegation",
      "icon": "🌐",
      "x": 340,
      "y": 450
    },
    {
      "id": "r53",
      "label": "Route 53",
      "sub": "acme.com zone",
      "icon": "🧭",
      "w": 160,
      "x": 340,
      "y": 240
    },
    {
      "id": "hc",
      "label": "Health checkers",
      "sub": "global probes",
      "icon": "🩺",
      "w": 160,
      "x": 600,
      "y": 240
    },
    {
      "id": "mum",
      "label": "ALB Mumbai",
      "sub": "PRIMARY",
      "icon": "⚖️",
      "x": 860,
      "y": 110
    },
    {
      "id": "sgp",
      "label": "ALB Singapore",
      "sub": "SECONDARY",
      "icon": "⚖️",
      "w": 160,
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Normal lookup",
      "steps": [
        {
          "from": "browser",
          "to": "resolver",
          "label": "api.acme.com?",
          "note": "The browser asks the configured recursive resolver."
        },
        {
          "from": "resolver",
          "to": "root",
          "label": "who serves .com / acme.com?",
          "note": "If not cached, the resolver walks root → TLD to find acme.com's name servers."
        },
        {
          "from": "resolver",
          "to": "r53",
          "label": "A api.acme.com",
          "note": "Route 53's name servers are authoritative for the zone."
        },
        {
          "from": "hc",
          "to": "mum",
          "label": "GET /health → 200",
          "kind": "ok",
          "note": "The primary is healthy."
        },
        {
          "from": "r53",
          "to": "resolver",
          "label": "ALIAS → Mumbai ALB IPs (TTL 60)",
          "kind": "ok",
          "note": "The answer is cached for 60 seconds.",
          "vars": {
            "Answer": "Mumbai",
            "TTL": "60 s"
          }
        },
        {
          "from": "browser",
          "to": "mum",
          "label": "HTTPS request",
          "kind": "ok",
          "note": "The browser connects to the returned IP."
        }
      ]
    },
    {
      "name": "Region failover",
      "steps": [
        {
          "from": "hc",
          "to": "mum",
          "label": "health checks fail ×3",
          "kind": "err",
          "note": "The Mumbai region has an outage.",
          "vars": {
            "Mumbai": "unhealthy"
          }
        },
        {
          "from": "hc",
          "to": "r53",
          "label": "PRIMARY unhealthy",
          "kind": "warn",
          "note": "Route 53 stops returning the primary record."
        },
        {
          "from": "resolver",
          "to": "r53",
          "label": "TTL expired → ask again",
          "note": "After the cached answer expires the resolver re-queries."
        },
        {
          "from": "r53",
          "to": "resolver",
          "label": "→ Singapore ALB",
          "note": "The failover policy returns the secondary.",
          "vars": {
            "Answer": "Singapore"
          }
        },
        {
          "from": "browser",
          "to": "sgp",
          "label": "traffic moves",
          "kind": "ok",
          "note": "Users reach the DR region within roughly TTL + detection time.",
          "vars": {
            "Users_on": "Singapore"
          }
        }
      ]
    }
  ]
};
