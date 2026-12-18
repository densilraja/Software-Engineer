FLOWS["spring-cloud/eureka"] = {
  "title": "Register, heartbeat, discover, load balance",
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
      "label": "inventory-service #1",
      "sub": "10.0.1.5:8081",
      "icon": "📦",
      "x": 800,
      "y": 230,
      "w": 190
    },
    {
      "id": "inv2",
      "label": "inventory-service #2",
      "sub": "10.0.1.6:8081",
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
          "note": "Each instance registers its name, host and port when it starts."
        },
        {
          "from": "inv2",
          "to": "eureka",
          "label": "register",
          "note": "A second instance registers under the same name."
        },
        {
          "from": "inv1",
          "to": "eureka",
          "label": "heartbeat every 30s",
          "kind": "ok",
          "note": "Instances renew their lease with heartbeats."
        },
        {
          "from": "order",
          "to": "eureka",
          "label": "fetch registry",
          "note": "Clients download and cache the registry, refreshing every 30 seconds."
        },
        {
          "from": "order",
          "to": "lb",
          "label": "http://inventory-service",
          "note": "The caller uses the logical name, not an IP."
        },
        {
          "from": "lb",
          "to": "inv1",
          "label": "round robin",
          "kind": "ok",
          "note": "Spring Cloud LoadBalancer picks an instance from the cached list."
        },
        {
          "from": "lb",
          "to": "inv2",
          "label": "next call",
          "kind": "ok",
          "note": "The next call goes to the other instance."
        }
      ]
    },
    {
      "name": "Instance dies",
      "steps": [
        {
          "at": "inv2",
          "label": "crash",
          "kind": "err",
          "note": "Instance 2 stops sending heartbeats."
        },
        {
          "from": "lb",
          "to": "inv2",
          "label": "stale list",
          "kind": "err",
          "note": "Until the lease expires (90s) and caches refresh, some calls still go to the dead instance. Retries and health checks cover this gap."
        },
        {
          "from": "eureka",
          "to": "order",
          "label": "evicted",
          "kind": "ok",
          "note": "After eviction, the registry and the client caches only list instance 1."
        }
      ]
    }
  ]
};
