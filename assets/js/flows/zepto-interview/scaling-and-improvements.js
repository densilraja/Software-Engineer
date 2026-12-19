FLOWS["zepto-interview/scaling-and-improvements"] = {
  "title": "Scaling out to three instances",
  "nodes": [
    {
      "id": "lb",
      "label": "Load balancer",
      "sub": "ALB",
      "icon": "⚖️",
      "x": 120,
      "y": 260
    },
    {
      "id": "i1",
      "label": "Backend 1",
      "sub": "stateless",
      "icon": "🍃",
      "x": 380,
      "y": 100
    },
    {
      "id": "i2",
      "label": "Backend 2",
      "sub": "stateless",
      "icon": "🍃",
      "x": 380,
      "y": 260
    },
    {
      "id": "i3",
      "label": "Backend 3",
      "sub": "stateless",
      "icon": "🍃",
      "x": 380,
      "y": 420
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "cache, limits, pub/sub",
      "icon": "⚡",
      "x": 680,
      "y": 180,
      "w": 180
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "primary + replica",
      "icon": "🗄️",
      "x": 680,
      "y": 380
    },
    {
      "id": "cust",
      "label": "Customer SSE",
      "sub": "on instance 1",
      "icon": "📡",
      "x": 900,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "What works already",
      "steps": [
        {
          "from": "lb",
          "to": "i2",
          "label": "any request",
          "note": "JWT is stateless, so any instance can serve any request.",
          "kind": "ok"
        },
        {
          "from": "i2",
          "to": "redis",
          "label": "shared limits + cache",
          "note": "Rate limits and cache are global through Redis.",
          "kind": "ok"
        },
        {
          "from": "i3",
          "to": "db",
          "label": "checkout",
          "note": "Row locks in MySQL keep stock correct across instances.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "What needs a fix",
      "steps": [
        {
          "from": "i3",
          "to": "db",
          "label": "rider update on instance 3",
          "note": "The status changes on instance 3."
        },
        {
          "from": "i1",
          "to": "cust",
          "label": "SSE lives on instance 1",
          "note": "Instance 1 never hears about it.",
          "kind": "err"
        },
        {
          "from": "i3",
          "to": "redis",
          "label": "publish order.status",
          "note": "Fix: publish to Redis pub/sub; every instance pushes to its own emitters.",
          "kind": "ok"
        }
      ]
    }
  ]
};
