FLOWS["lld/chain-of-responsibility"] = {
  "title": "Ravi's POST /orders through rate limit, auth and validation",
  "nodes": [
    {
      "id": "client",
      "label": "Request",
      "sub": "POST /orders",
      "icon": "📨",
      "x": 100,
      "y": 250
    },
    {
      "id": "rate",
      "label": "RateLimitHandler",
      "sub": "→ 429",
      "icon": "🚦",
      "w": 180,
      "x": 340,
      "y": 100
    },
    {
      "id": "auth",
      "label": "AuthHandler",
      "sub": "→ 401",
      "icon": "🔐",
      "w": 160,
      "x": 560,
      "y": 250
    },
    {
      "id": "valid",
      "label": "ValidationHandler",
      "sub": "→ 400",
      "icon": "✅",
      "w": 180,
      "x": 780,
      "y": 100
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "business logic",
      "icon": "⚙️",
      "w": 160,
      "x": 870,
      "y": 400
    },
    {
      "id": "reject",
      "label": "Response",
      "sub": "rejected early",
      "icon": "⛔",
      "w": 160,
      "x": 340,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Passes all",
      "steps": [
        {
          "from": "client",
          "to": "rate",
          "label": "handle(req)",
          "note": "The request enters the first handler."
        },
        {
          "from": "rate",
          "to": "auth",
          "label": "within limit → next",
          "kind": "ok",
          "note": "Each handler does one check, then passes along.",
          "vars": {
            "Rate": "12 of 100 per min"
          }
        },
        {
          "from": "auth",
          "to": "valid",
          "label": "token valid → next",
          "kind": "ok",
          "note": "Handlers don't know who comes after them.",
          "vars": {
            "User": "Ravi"
          }
        },
        {
          "from": "valid",
          "to": "ctrl",
          "label": "body valid → next",
          "kind": "ok",
          "note": "Reaches the end of the chain.",
          "vars": {
            "Result": "order placed"
          }
        }
      ]
    },
    {
      "name": "Stopped",
      "steps": [
        {
          "from": "client",
          "to": "rate",
          "label": "handle(req)",
          "note": "Same chain."
        },
        {
          "from": "rate",
          "to": "auth",
          "label": "ok → next",
          "kind": "ok",
          "note": "Rate limit passes."
        },
        {
          "at": "auth",
          "label": "token expired",
          "kind": "err",
          "note": "AuthHandler decides to stop.",
          "vars": {
            "Token": "expired"
          }
        },
        {
          "from": "auth",
          "to": "reject",
          "label": "401, chain ends",
          "kind": "warn",
          "note": "Validation and controller never run: cheap rejection.",
          "vars": {
            "Result": "401",
            "Handlers_run": "2"
          }
        }
      ]
    }
  ]
};
