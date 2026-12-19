FLOWS["zepto-platform/error-handling"] = {
  "title": "From exception to problem JSON",
  "nodes": [
    {
      "id": "svc",
      "label": "Service",
      "sub": "throws",
      "icon": "⚙️",
      "x": 120,
      "y": 260
    },
    {
      "id": "ex",
      "label": "BusinessException",
      "sub": "INSUFFICIENT_STOCK",
      "icon": "💥",
      "x": 360,
      "y": 260,
      "w": 170
    },
    {
      "id": "gh",
      "label": "GlobalExceptionHandler",
      "sub": "@RestControllerAdvice",
      "icon": "🧯",
      "x": 620,
      "y": 260,
      "w": 190
    },
    {
      "id": "pf",
      "label": "ProblemDetailFactory",
      "sub": "type, traceId",
      "icon": "🧾",
      "x": 620,
      "y": 430,
      "w": 170
    },
    {
      "id": "client",
      "label": "Client",
      "sub": "shows message",
      "icon": "🧑",
      "x": 880,
      "y": 260
    },
    {
      "id": "sec",
      "label": "Security handlers",
      "sub": "401 / 403",
      "icon": "🛡️",
      "x": 880,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Business error",
      "steps": [
        {
          "from": "svc",
          "to": "ex",
          "label": "throw",
          "note": "reserve() finds only 2 units left for a request of 3."
        },
        {
          "from": "ex",
          "to": "gh",
          "label": "caught",
          "note": "The advice has a handler for BusinessException and its subclasses."
        },
        {
          "from": "gh",
          "to": "pf",
          "label": "create(code, detail, path)",
          "note": "Status 422 and title come from the enum; traceId from the MDC."
        },
        {
          "from": "gh",
          "to": "client",
          "label": "422 problem+json",
          "note": "The frontend switches on errorCode and refreshes the cart.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Unexpected bug",
      "steps": [
        {
          "from": "svc",
          "to": "gh",
          "label": "NullPointerException",
          "note": "A bug nobody expected.",
          "kind": "err"
        },
        {
          "from": "gh",
          "to": "client",
          "label": "500 INTERNAL_ERROR",
          "note": "Logged with stack trace and traceId; the client sees only a generic message and the traceId.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Before the controller",
      "steps": [
        {
          "from": "sec",
          "to": "client",
          "label": "401 UNAUTHORIZED",
          "note": "Missing or expired token: the entry point writes the same problem format.",
          "kind": "warn"
        }
      ]
    }
  ]
};
