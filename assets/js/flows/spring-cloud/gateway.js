FLOWS["spring-cloud/gateway"] = {
  "title": "Route, filter, rate limit, forward",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "browser/app",
      "icon": "👥",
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
          "label": "GET /orders/42",
          "note": "The request matches the Path=/orders/** predicate."
        },
        {
          "from": "gw",
          "to": "auth",
          "label": "validate JWT",
          "kind": "ok",
          "note": "A global filter checks the token once, so services don't each repeat it."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "token bucket",
          "kind": "ok",
          "note": "RequestRateLimiter checks the caller's bucket in Redis."
        },
        {
          "from": "gw",
          "to": "eureka",
          "label": "resolve lb://order-service",
          "note": "The route target is a service name."
        },
        {
          "from": "gw",
          "to": "orders",
          "label": "forward + X-Request-Id",
          "kind": "ok",
          "note": "Filters can add headers, rewrite paths or set timeouts."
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
          "kind": "warn",
          "note": "A client sends a burst."
        },
        {
          "from": "gw",
          "to": "redis",
          "label": "bucket empty",
          "kind": "err",
          "note": "No tokens left."
        },
        {
          "from": "gw",
          "to": "client",
          "label": "429 Too Many Requests",
          "kind": "err",
          "note": "The gateway rejects it before it reaches any service."
        }
      ]
    }
  ]
};
