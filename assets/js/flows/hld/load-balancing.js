FLOWS["hld/load-balancing"] = {
  "title": "A user in Pune reaches the nearest healthy region",
  "nodes": [
    {
      "id": "user",
      "label": "User in Pune",
      "sub": "",
      "icon": "🧑",
      "x": 90,
      "y": 250
    },
    {
      "id": "dns",
      "label": "GeoDNS",
      "sub": "latency routing",
      "icon": "🧭",
      "x": 300,
      "y": 100
    },
    {
      "id": "lbm",
      "label": "LB Mumbai",
      "sub": "ALB",
      "icon": "⚖️",
      "x": 540,
      "y": 250
    },
    {
      "id": "lbs",
      "label": "LB Singapore",
      "sub": "standby region",
      "icon": "⚖️",
      "w": 160,
      "x": 540,
      "y": 440
    },
    {
      "id": "s1",
      "label": "App A",
      "sub": "3 conns",
      "icon": "🖥️",
      "x": 820,
      "y": 100
    },
    {
      "id": "s2",
      "label": "App B",
      "sub": "11 conns",
      "icon": "🖥️",
      "x": 820,
      "y": 250
    },
    {
      "id": "s3",
      "label": "App C",
      "sub": "unhealthy",
      "icon": "🖥️",
      "x": 820,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "user",
          "to": "dns",
          "label": "api.example.com?",
          "note": "GeoDNS picks the closest healthy region.",
          "vars": {
            "Region": "-",
            "Server": "-"
          }
        },
        {
          "from": "dns",
          "to": "user",
          "label": "Mumbai LB IPs",
          "note": "Pune is closest to Mumbai.",
          "vars": {
            "Region": "Mumbai"
          }
        },
        {
          "from": "user",
          "to": "lbm",
          "label": "HTTPS request",
          "note": "The regional load balancer gets it."
        },
        {
          "from": "lbm",
          "to": "s3",
          "label": "health check fails",
          "note": "App C is failing checks, so it is skipped.",
          "kind": "warn"
        },
        {
          "from": "lbm",
          "to": "s1",
          "label": "least connections: A",
          "note": "The least busy healthy server wins.",
          "kind": "ok",
          "vars": {
            "Server": "App A"
          }
        }
      ]
    },
    {
      "name": "Region failure",
      "steps": [
        {
          "at": "lbm",
          "label": "Mumbai region down",
          "note": "A power problem takes the region down.",
          "kind": "err",
          "vars": {
            "Region": "down"
          }
        },
        {
          "from": "dns",
          "to": "lbs",
          "label": "now answer Singapore",
          "note": "After the DNS TTL (60 s) users get Singapore.",
          "vars": {
            "Region": "Singapore"
          }
        },
        {
          "from": "user",
          "to": "lbs",
          "label": "requests",
          "note": "About 60 ms slower, but the app stays up.",
          "kind": "ok"
        }
      ]
    }
  ]
};
