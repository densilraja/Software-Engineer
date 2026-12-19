FLOWS["zepto-architecture/request-lifecycle"] = {
  "title": "One authenticated request, layer by layer",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "Bearer token",
      "icon": "🧑",
      "x": 90,
      "y": 260
    },
    {
      "id": "corr",
      "label": "CorrelationId",
      "sub": "X-Request-Id",
      "icon": "🔖",
      "x": 260,
      "y": 100
    },
    {
      "id": "crypto",
      "label": "Decrypt",
      "sub": "AES-GCM",
      "icon": "🔐",
      "x": 450,
      "y": 100
    },
    {
      "id": "rate",
      "label": "RateLimit",
      "sub": "rule:ip",
      "icon": "🚦",
      "x": 640,
      "y": 100
    },
    {
      "id": "jwt",
      "label": "JWT filter",
      "sub": "SecurityContext",
      "icon": "🛡️",
      "x": 830,
      "y": 100
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@Valid",
      "icon": "🎛️",
      "x": 830,
      "y": 260
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "@Transactional",
      "icon": "⚙️",
      "x": 640,
      "y": 400
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "rows",
      "icon": "🗄️",
      "x": 400,
      "y": 400
    },
    {
      "id": "err",
      "label": "Exception handler",
      "sub": "RFC 9457",
      "icon": "🧯",
      "x": 260,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "client",
          "to": "corr",
          "label": "POST /api/v1/cart/items",
          "note": "The request arrives. A trace id is created (or taken from X-Request-Id) and stored in the MDC."
        },
        {
          "from": "corr",
          "to": "crypto",
          "label": "decrypt body",
          "note": "If payload encryption is on, the {payload: ...} envelope is decrypted into normal JSON for the rest of the chain."
        },
        {
          "from": "crypto",
          "to": "rate",
          "label": "no rule matches",
          "note": "Cart calls have no limit rule, so the request passes through untouched."
        },
        {
          "from": "rate",
          "to": "jwt",
          "label": "parse token",
          "note": "Signature, issuer, audience and expiry are checked. The user and role go into the SecurityContext."
        },
        {
          "from": "jwt",
          "to": "ctrl",
          "label": "@PreAuthorize USER",
          "note": "URL rules and the method annotation both allow a customer."
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "addItem(userId, req)",
          "note": "Validation passed; the controller calls the service once."
        },
        {
          "from": "svc",
          "to": "db",
          "label": "upsert cart_items",
          "note": "Unique (cart_id, product_id) keeps one line per product.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Something fails",
      "steps": [
        {
          "from": "svc",
          "to": "err",
          "label": "InsufficientStockException",
          "note": "The service throws a BusinessException subclass with an ErrorCode."
        },
        {
          "from": "err",
          "to": "client",
          "label": "422 INSUFFICIENT_STOCK",
          "note": "GlobalExceptionHandler turns it into a problem document with the traceId. No stack trace leaks.",
          "kind": "warn"
        }
      ]
    }
  ]
};
