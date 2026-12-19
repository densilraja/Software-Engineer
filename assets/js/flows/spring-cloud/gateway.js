FLOWS["spring-cloud/gateway"] = {
  "title": "Spring Cloud Gateway in front of the food app",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
      "sub": "browser/app",
      "icon": "📱",
      "x": 90,
      "y": 260,
      "w": 120
    },
    {
      "id": "gw",
      "label": "Gateway",
      "sub": "route predicates",
      "icon": "🚪",
      "x": 300,
      "y": 260
    },
    {
      "id": "auth",
      "label": "Auth filter",
      "sub": "JWT check",
      "icon": "🛡️",
      "x": 300,
      "y": 90
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "rate limiter",
      "icon": "⚡",
      "x": 300,
      "y": 440
    },
    {
      "id": "orders",
      "label": "order-service",
      "sub": "/orders/**",
      "icon": "🧾",
      "x": 650,
      "y": 150
    },
    {
      "id": "users",
      "label": "user-service",
      "sub": "/users/**",
      "icon": "👤",
      "x": 650,
      "y": 380
    },
    {
      "id": "eureka",
      "label": "Eureka",
      "sub": "lb://",
      "icon": "📒",
      "x": 900,
      "y": 260,
      "w": 120
    }
  ],
  "scenarios": [
    {
      "name": "Allowed request",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "GET /orders/48213",
          "note": "Matches the route Path=/orders/**.",
          "vars": {
            "Tokens_left": "20"
          }
        },
        {
          "from": "gw",
          "to": "auth",
          "label": "validate JWT",
          "note": "Checked once at the edge."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "token bucket",
          "note": "RequestRateLimiter checks Ravi's bucket in Redis.",
          "vars": {
            "Tokens_left": "19"
          }
        },
        {
          "from": "gw",
          "to": "eureka",
          "label": "resolve lb://order-service",
          "note": "The target is a service name."
        },
        {
          "from": "gw",
          "to": "orders",
          "label": "forward + X-Request-Id",
          "note": "A request id is added so logs from every service can be joined.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Too many requests",
      "steps": [
        {
          "from": "client",
          "to": "gw",
          "label": "burst of 500",
          "note": "A broken app version loops on the tracking screen.",
          "vars": {
            "Tokens_left": "20"
          }
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "bucket empty",
          "note": "No tokens left.",
          "vars": {
            "Tokens_left": "0"
          }
        },
        {
          "from": "gw",
          "to": "client",
          "label": "429",
          "note": "Rejected at the gateway before any service is touched.",
          "kind": "warn"
        }
      ]
    }
  ]
};
