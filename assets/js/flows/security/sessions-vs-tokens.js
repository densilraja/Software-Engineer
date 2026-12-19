FLOWS["security/sessions-vs-tokens"] = {
  "title": "Logging Ravi out: session vs JWT",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "request",
      "icon": "📱",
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
      "name": "Server session",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "Cookie: sid=abc",
          "note": "The app sends an opaque session id.",
          "vars": {
            "Logout_takes_effect": "-"
          }
        },
        {
          "from": "api",
          "to": "r",
          "label": "GET sess:abc",
          "note": "The server looks up Ravi in Redis."
        },
        {
          "from": "r",
          "to": "api",
          "label": "{user: ravi}",
          "note": "Deleting this key logs Ravi out on the next request.",
          "kind": "ok",
          "vars": {
            "Logout_takes_effect": "instantly"
          }
        }
      ]
    },
    {
      "name": "Stateless JWT",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "Bearer token",
          "note": "The app sends a signed JWT."
        },
        {
          "at": "api",
          "label": "verify signature locally",
          "note": "No Redis call, fast. But a stolen token works until it expires, so keep it short (15 minutes).",
          "kind": "warn",
          "vars": {
            "Logout_takes_effect": "at expiry"
          }
        }
      ]
    }
  ]
};
