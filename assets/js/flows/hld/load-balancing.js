FLOWS["hld/load-balancing"] = {
  "title": "Global DNS routing, then L7 balancing inside a region",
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
          "label": "api.acme.com?",
          "note": "DNS picks the lowest-latency healthy region."
        },
        {
          "from": "dns",
          "to": "user",
          "label": "Mumbai LB IPs",
          "note": "The user is closest to Mumbai."
        },
        {
          "from": "user",
          "to": "lbm",
          "label": "HTTPS request",
          "note": "Regional L7 load balancer."
        },
        {
          "from": "lbm",
          "to": "s3",
          "label": "health check fails",
          "kind": "err",
          "note": "App C is skipped."
        },
        {
          "from": "lbm",
          "to": "s1",
          "label": "least connections → A",
          "kind": "ok",
          "note": "The least busy healthy instance wins."
        }
      ]
    },
    {
      "name": "Region failure",
      "steps": [
        {
          "at": "lbm",
          "label": "Mumbai region down",
          "kind": "err",
          "note": "Health checks for the region fail."
        },
        {
          "from": "dns",
          "to": "lbs",
          "label": "answers now → Singapore",
          "kind": "warn",
          "note": "After TTL expiry users resolve to the standby region."
        },
        {
          "from": "user",
          "to": "lbs",
          "label": "requests",
          "kind": "ok",
          "note": "Higher latency, but the service stays up."
        }
      ]
    }
  ]
};
