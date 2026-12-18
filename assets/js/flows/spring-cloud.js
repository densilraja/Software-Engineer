FLOWS["spring-cloud"] = {
  "title": "A request through a Spring Cloud system",
  "nodes": [
    {
      "id": "client",
      "label": "Mobile app",
      "sub": "client",
      "icon": "📱",
      "x": 90,
      "y": 260,
      "w": 130
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "Spring Cloud Gateway",
      "icon": "🚪",
      "x": 290,
      "y": 260,
      "w": 170
    },
    {
      "id": "eureka",
      "label": "Eureka",
      "sub": "service registry",
      "icon": "📒",
      "x": 290,
      "y": 450
    },
    {
      "id": "config",
      "label": "Config Server",
      "sub": "Git-backed",
      "icon": "⚙️",
      "x": 520,
      "y": 450
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "Feign + Resilience4j",
      "icon": "🧾",
      "x": 520,
      "y": 260,
      "w": 170
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "2 instances",
      "icon": "💳",
      "x": 770,
      "y": 140,
      "w": 160
    },
    {
      "id": "db",
      "label": "Orders DB",
      "sub": "Postgres",
      "icon": "🗄️",
      "x": 770,
      "y": 380,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "from": "order",
          "to": "config",
          "label": "fetch config",
          "note": "On startup each service pulls its settings (URLs, timeouts, feature flags) from the Config Server."
        },
        {
          "from": "order",
          "to": "eureka",
          "label": "register",
          "note": "It registers itself in Eureka with its host and port, then sends heartbeats."
        },
        {
          "from": "pay",
          "to": "eureka",
          "label": "register x2",
          "kind": "ok",
          "note": "Both payment instances register too."
        }
      ]
    },
    {
      "name": "Place an order",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "POST /orders",
          "note": "All traffic enters through the gateway."
        },
        {
          "from": "gw",
          "to": "eureka",
          "label": "lb://order-service",
          "note": "The gateway asks the registry where order-service runs."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "route",
          "note": "It forwards the request to a healthy instance."
        },
        {
          "from": "order",
          "to": "db",
          "label": "INSERT order",
          "note": "The order is saved."
        },
        {
          "from": "order",
          "to": "pay",
          "label": "Feign: charge()",
          "note": "A Feign client calls payment-service by name, load balanced across instances."
        },
        {
          "from": "pay",
          "to": "order",
          "label": "timeout",
          "kind": "err",
          "note": "Payment is slow. Resilience4j times out the call."
        },
        {
          "from": "order",
          "to": "client",
          "label": "fallback: PENDING",
          "kind": "warn",
          "note": "The circuit breaker returns a fallback instead of hanging, and after repeated failures it opens to protect both services."
        }
      ]
    }
  ]
};
