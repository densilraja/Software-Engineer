FLOWS["microservices/service-discovery"] = {
  "title": "Registering instances and discovering them by name",
  "nodes": [
    {
      "id": "i1",
      "label": "inventory #1",
      "sub": "10.0.3.11:8080",
      "icon": "📦",
      "w": 170,
      "x": 120,
      "y": 90
    },
    {
      "id": "i2",
      "label": "inventory #2",
      "sub": "10.0.4.27:8080",
      "icon": "📦",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "i3",
      "label": "inventory #3",
      "sub": "new (autoscaled)",
      "icon": "🆕",
      "w": 170,
      "x": 120,
      "y": 410
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "Eureka / Consul",
      "icon": "📇",
      "x": 470,
      "y": 250
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "@LoadBalanced client",
      "icon": "🛒",
      "w": 190,
      "x": 820,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Register & discover",
      "steps": [
        {
          "from": "i1",
          "to": "reg",
          "label": "register + heartbeat",
          "note": "Each instance registers its address under the name inventory-service."
        },
        {
          "from": "i2",
          "to": "reg",
          "label": "register + heartbeat",
          "note": "Heartbeats every 30 s keep the lease alive."
        },
        {
          "from": "order",
          "to": "reg",
          "label": "instances of inventory-service?",
          "note": "The client fetches and caches the instance list."
        },
        {
          "from": "reg",
          "to": "order",
          "label": "[10.0.3.11, 10.0.4.27]",
          "kind": "ok",
          "note": "Healthy instances only."
        },
        {
          "from": "order",
          "to": "i2",
          "label": "GET /api/stock (round robin)",
          "kind": "ok",
          "note": "Client-side load balancing picks an instance."
        }
      ]
    },
    {
      "name": "Changes",
      "steps": [
        {
          "from": "i3",
          "to": "reg",
          "label": "register",
          "note": "Autoscaling adds an instance."
        },
        {
          "at": "i1",
          "label": "crash: heartbeats stop",
          "kind": "err",
          "note": "Instance 1 dies."
        },
        {
          "at": "reg",
          "label": "evict #1 after lease expiry",
          "kind": "warn",
          "note": "The registry removes it."
        },
        {
          "from": "reg",
          "to": "order",
          "label": "refresh: [#2, #3]",
          "note": "Clients refresh their cached list."
        },
        {
          "from": "order",
          "to": "i3",
          "label": "traffic to new instance",
          "kind": "ok",
          "note": "No config change or redeploy needed."
        }
      ]
    }
  ]
};
