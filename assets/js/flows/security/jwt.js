FLOWS["security/jwt"] = {
  "title": "Access token expiry & refresh rotation",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "SPA / mobile",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "api",
      "label": "API",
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
          "label": "expired JWT",
          "note": "Access token passed its 15-minute exp claim."
        },
        {
          "from": "api",
          "to": "c",
          "label": "401 expired",
          "kind": "err",
          "note": "API rejects the expired access token."
        },
        {
          "from": "c",
          "to": "as",
          "label": "POST /refresh",
          "note": "Client sends HttpOnly refresh token."
        },
        {
          "from": "as",
          "to": "db",
          "label": "rotate token",
          "note": "Old refresh token is revoked; a fresh pair is stored."
        },
        {
          "from": "as",
          "to": "c",
          "label": "new JWT + RT",
          "kind": "ok",
          "note": "Client retries the original API request seamlessly."
        }
      ]
    }
  ]
};
