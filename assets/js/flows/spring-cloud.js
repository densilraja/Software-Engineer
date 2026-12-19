FLOWS["spring-cloud"] = {
  "title": "The food app on Spring Cloud: startup, then Ravi's order",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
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
          "note": "order-service starts and pulls its settings: payment timeout 2 s, max discount 20 percent.",
          "vars": {
            "Instances_registered": "0"
          }
        },
        {
          "from": "order",
          "to": "eureka",
          "label": "register",
          "note": "It tells Eureka \"order-service is at 10.0.2.14:8080\" and sends heartbeats.",
          "vars": {
            "Instances_registered": "1"
          }
        },
        {
          "from": "pay",
          "to": "eureka",
          "label": "register x2",
          "note": "Two payment-service instances register too.",
          "vars": {
            "Instances_registered": "3"
          }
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
          "note": "Ravi places his biryani order.",
          "vars": {
            "Order": "#48213",
            "Status": "-"
          }
        },
        {
          "from": "gw",
          "to": "eureka",
          "label": "lb://order-service",
          "note": "The gateway asks where order-service runs."
        },
        {
          "from": "gw",
          "to": "order",
          "label": "route",
          "note": "It forwards to a healthy instance."
        },
        {
          "from": "order",
          "to": "db",
          "label": "INSERT order PENDING",
          "note": "Saved.",
          "vars": {
            "Status": "PENDING"
          }
        },
        {
          "from": "order",
          "to": "pay",
          "label": "Feign: charge(₹598)",
          "note": "A Feign client calls payment-service by name, load balanced."
        },
        {
          "from": "pay",
          "to": "order",
          "label": "timeout after 2 s",
          "note": "The UPI provider is slow tonight. Resilience4j stops waiting.",
          "kind": "warn"
        },
        {
          "from": "order",
          "to": "client",
          "label": "fallback: payment pending",
          "note": "Instead of hanging, Ravi sees \"Payment pending, we will confirm in a minute\", and a retry job finishes it.",
          "kind": "ok",
          "vars": {
            "Status": "PAYMENT_PENDING"
          }
        }
      ]
    }
  ]
};
