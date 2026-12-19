FLOWS["security/jwt"] = {
  "title": "Ravi's access token expires while tracking his order",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "SPA / mobile",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "api",
      "label": "order-service",
      "sub": "verifies RS256",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "as",
      "label": "Auth Server",
      "sub": "issues JWTs",
      "icon": "🔑",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "db",
      "label": "Refresh Store",
      "sub": "hashed tokens",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Refresh flow",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "GET /orders/48213 with expired JWT",
          "note": "The 15 minute access token ran out while Ravi waited for his food.",
          "vars": {
            "Access_token": "expired"
          }
        },
        {
          "from": "api",
          "to": "c",
          "label": "401 token expired",
          "note": "The API rejects it."
        },
        {
          "from": "c",
          "to": "as",
          "label": "POST /auth/refresh",
          "note": "The app sends the refresh token from an HttpOnly cookie."
        },
        {
          "from": "as",
          "to": "db",
          "label": "rotate refresh token",
          "note": "The old refresh token is revoked and a new pair is stored. Reusing the old one later would be detected as theft."
        },
        {
          "from": "as",
          "to": "c",
          "label": "new JWT + refresh token",
          "note": "The app retries the tracking call. Ravi never noticed.",
          "kind": "ok",
          "vars": {
            "Access_token": "valid 15 min"
          }
        }
      ]
    }
  ]
};
