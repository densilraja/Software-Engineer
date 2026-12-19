FLOWS["aws/api-gateway"] = {
  "title": "The food app's order API on API Gateway + Lambda",
  "nodes": [
    {
      "id": "app",
      "label": "Mobile app",
      "sub": "Bearer JWT",
      "icon": "📱",
      "x": 90,
      "y": 240
    },
    {
      "id": "cognito",
      "label": "Cognito",
      "sub": "issues JWT",
      "icon": "🪪",
      "x": 90,
      "y": 440
    },
    {
      "id": "gw",
      "label": "API Gateway",
      "sub": "stage: prod",
      "icon": "🚪",
      "w": 160,
      "x": 340,
      "y": 240
    },
    {
      "id": "auth",
      "label": "JWT authorizer",
      "sub": "iss · aud · exp",
      "icon": "🔐",
      "w": 160,
      "x": 340,
      "y": 70
    },
    {
      "id": "throttle",
      "label": "Throttling",
      "sub": "rate 100 · burst 200",
      "icon": "🚦",
      "w": 170,
      "x": 340,
      "y": 430
    },
    {
      "id": "fn",
      "label": "Lambda",
      "sub": "CreateOrder",
      "icon": "λ",
      "x": 640,
      "y": 240
    },
    {
      "id": "ddb",
      "label": "DynamoDB",
      "sub": "orders",
      "icon": "🗃️",
      "x": 880,
      "y": 240
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "cognito",
          "to": "app",
          "label": "id/access token",
          "note": "The user signs in and receives a JWT.",
          "vars": {
            "Token": "valid"
          }
        },
        {
          "from": "app",
          "to": "gw",
          "label": "POST /orders",
          "note": "The token goes in the Authorization header."
        },
        {
          "from": "gw",
          "to": "auth",
          "label": "verify signature & claims",
          "note": "The JWT authorizer checks issuer, audience, expiry and scopes; no code needed."
        },
        {
          "from": "gw",
          "to": "throttle",
          "label": "token available?",
          "kind": "ok",
          "note": "Rate and burst limits are checked per route/stage.",
          "vars": {
            "Tokens_left": "99"
          }
        },
        {
          "from": "gw",
          "to": "fn",
          "label": "proxy event",
          "note": "The whole request becomes a JSON event."
        },
        {
          "from": "fn",
          "to": "ddb",
          "label": "PutItem",
          "kind": "ok",
          "note": "Business logic runs.",
          "vars": {
            "Order": "#48213 saved"
          }
        },
        {
          "from": "gw",
          "to": "app",
          "label": "201 Created",
          "kind": "ok",
          "note": "The response passes back through the gateway.",
          "vars": {
            "Status": "201"
          }
        }
      ]
    },
    {
      "name": "Rejected",
      "steps": [
        {
          "from": "app",
          "to": "gw",
          "label": "POST with expired JWT",
          "note": "The token expired an hour ago.",
          "vars": {
            "Token": "expired 1 h ago"
          }
        },
        {
          "from": "auth",
          "to": "gw",
          "label": "invalid",
          "kind": "err",
          "note": "The authorizer rejects it."
        },
        {
          "from": "gw",
          "to": "app",
          "label": "401 Unauthorized",
          "kind": "err",
          "note": "Lambda is never invoked; you don't pay for it.",
          "vars": {
            "Status": "401",
            "Lambda_cost": "0"
          }
        },
        {
          "from": "app",
          "to": "gw",
          "label": "500 req/s from a script",
          "kind": "warn",
          "note": "A buggy client floods the API.",
          "vars": {
            "Rate": "500 req/s"
          }
        },
        {
          "from": "throttle",
          "to": "gw",
          "label": "bucket empty",
          "kind": "err",
          "note": "Requests beyond rate + burst are refused."
        },
        {
          "from": "gw",
          "to": "app",
          "label": "429 Too Many Requests",
          "kind": "err",
          "note": "The backend and database stay protected.",
          "vars": {
            "Status": "429"
          }
        }
      ]
    }
  ]
};
