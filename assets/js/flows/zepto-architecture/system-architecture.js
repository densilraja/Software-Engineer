FLOWS["zepto-architecture/system-architecture"] = {
  "title": "A request through the deployed stack",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "React SPA",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "nginx",
      "label": "nginx :3000",
      "sub": "static + proxy",
      "icon": "🌐",
      "x": 300,
      "y": 260
    },
    {
      "id": "filters",
      "label": "Filter chain",
      "sub": "rate limit, JWT",
      "icon": "🛡️",
      "x": 500,
      "y": 120,
      "w": 160
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "validation",
      "icon": "🎛️",
      "x": 500,
      "y": 260
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "@Transactional",
      "icon": "⚙️",
      "x": 500,
      "y": 400
    },
    {
      "id": "mysql",
      "label": "MySQL",
      "sub": "InnoDB",
      "icon": "🗄️",
      "x": 780,
      "y": 400
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "shared state",
      "icon": "⚡",
      "x": 780,
      "y": 260
    },
    {
      "id": "async",
      "label": "Async pool",
      "sub": "after commit",
      "icon": "📨",
      "x": 780,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Read request",
      "steps": [
        {
          "from": "browser",
          "to": "nginx",
          "label": "GET /api/v1/products/42",
          "note": "The SPA calls a relative URL. The browser sends it to the same host that served the page."
        },
        {
          "from": "nginx",
          "to": "filters",
          "label": "proxy_pass backend:8080",
          "note": "nginx forwards the request and adds X-Forwarded-For with the client IP."
        },
        {
          "from": "filters",
          "to": "ctrl",
          "label": "public GET",
          "note": "Product reads are public, so the JWT filter just passes. The rate limiter has no rule for this path."
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "getProduct(42)",
          "note": "The controller is thin: one service call."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "products:byId::42",
          "note": "@Cacheable checks Redis first. On a hit no SQL runs at all.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Write request",
      "steps": [
        {
          "from": "browser",
          "to": "nginx",
          "label": "POST /api/v1/orders",
          "note": "A signed-in customer places an order with an Authorization header and an Idempotency-Key."
        },
        {
          "from": "nginx",
          "to": "filters",
          "label": "10/min per IP",
          "note": "RateLimitFilter runs before the JWT filter, so floods are rejected cheaply."
        },
        {
          "from": "filters",
          "to": "ctrl",
          "label": "JWT valid, role USER",
          "note": "JwtAuthenticationFilter parses the token and sets the SecurityContext. @PreAuthorize allows USER."
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "placeOrder()",
          "note": "One @Transactional method does the whole checkout."
        },
        {
          "from": "svc",
          "to": "mysql",
          "label": "lock, reserve, insert",
          "note": "Rows are locked in product id order, stock reserved, order saved, cart cleared.",
          "kind": "ok"
        },
        {
          "from": "svc",
          "to": "async",
          "label": "OrderPlacedEvent",
          "note": "Published inside the transaction, delivered only after commit to async listeners (email, SSE)."
        }
      ]
    }
  ]
};
