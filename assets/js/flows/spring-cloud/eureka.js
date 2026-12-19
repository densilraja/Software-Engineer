FLOWS["spring-cloud/eureka"] = {
  "title": "order-service finds restaurant-service instances by name",
  "nodes": [
    {
      "id": "eureka",
      "label": "Eureka Server",
      "sub": "registry",
      "icon": "📒",
      "x": 500,
      "y": 90,
      "w": 170
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "Eureka client",
      "icon": "🧾",
      "x": 150,
      "y": 300,
      "w": 160
    },
    {
      "id": "inv1",
      "label": "restaurant-service #1",
      "sub": "10.0.3.11",
      "icon": "📦",
      "x": 800,
      "y": 230,
      "w": 190
    },
    {
      "id": "inv2",
      "label": "restaurant-service #2",
      "sub": "10.0.4.27",
      "icon": "📦",
      "x": 800,
      "y": 420,
      "w": 190
    },
    {
      "id": "lb",
      "label": "LoadBalancer",
      "sub": "client-side",
      "icon": "⚖️",
      "x": 450,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Discovery",
      "steps": [
        {
          "from": "inv1",
          "to": "eureka",
          "label": "register",
          "note": "Instance 1 registers when it starts.",
          "vars": {
            "Registered": "1"
          }
        },
        {
          "from": "inv2",
          "to": "eureka",
          "label": "register",
          "note": "Instance 2 registers under the same name.",
          "vars": {
            "Registered": "2"
          }
        },
        {
          "from": "inv1",
          "to": "eureka",
          "label": "heartbeat every 30 s",
          "note": "Heartbeats keep the lease alive."
        },
        {
          "from": "order",
          "to": "eureka",
          "label": "fetch registry",
          "note": "order-service downloads and caches the list every 30 s."
        },
        {
          "from": "order",
          "to": "lb",
          "label": "http://restaurant-service",
          "note": "The code uses the name only, never an IP."
        },
        {
          "from": "lb",
          "to": "inv1",
          "label": "round robin",
          "note": "Ravi's \"accept order\" call goes to #1."
        },
        {
          "from": "lb",
          "to": "inv2",
          "label": "next call",
          "note": "Priya's goes to #2.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Instance dies",
      "steps": [
        {
          "at": "inv2",
          "label": "crash",
          "note": "Instance 2 dies.",
          "kind": "err",
          "vars": {
            "Registered": "2 (one dead)"
          }
        },
        {
          "from": "lb",
          "to": "inv2",
          "label": "stale list",
          "note": "Until the lease expires (90 s) some calls still go there and fail. Retries on another instance hide it.",
          "kind": "warn"
        },
        {
          "from": "eureka",
          "to": "order",
          "label": "evicted",
          "note": "After eviction only healthy instances are listed.",
          "kind": "ok",
          "vars": {
            "Registered": "1"
          }
        }
      ]
    }
  ]
};
