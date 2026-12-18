FLOWS["security/sessions-vs-tokens"] = {
  "title": "Session lookup vs stateless JWT",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "request",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
      "sub": "app server",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "r",
      "label": "Redis",
      "sub": "session store",
      "icon": "⚡",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Session",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "Cookie: sid=abc",
          "note": "Browser sends opaque session ID."
        },
        {
          "from": "api",
          "to": "r",
          "label": "GET sess:abc",
          "note": "Server fetches user object from Redis."
        },
        {
          "from": "r",
          "to": "api",
          "label": "{user:alice}",
          "kind": "ok",
          "note": "Deleting this key logs Alice out immediately."
        }
      ]
    },
    {
      "name": "JWT",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "Bearer <jwt>",
          "note": "Client sends signed JWT."
        },
        {
          "at": "api",
          "label": "verify signature",
          "kind": "ok",
          "note": "Verified locally with public key — no Redis call."
        }
      ]
    }
  ]
};
