FLOWS["security/authn-vs-authz"] = {
  "title": "AuthN then AuthZ",
  "nodes": [
    {
      "id": "u",
      "label": "User",
      "sub": "GET /admin",
      "icon": "👤",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "an",
      "label": "AuthN",
      "sub": "valid token?",
      "icon": "🪪",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "az",
      "label": "AuthZ",
      "sub": "ROLE_ADMIN?",
      "icon": "🛡️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "res",
      "label": "Resource",
      "sub": "admin data",
      "icon": "🗄️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Missing token (401)",
      "steps": [
        {
          "from": "u",
          "to": "an",
          "label": "no header",
          "note": "Caller presents no credentials."
        },
        {
          "from": "an",
          "to": "u",
          "label": "401 Unauthorized",
          "kind": "err",
          "note": "Rejected before authorization even runs."
        }
      ]
    },
    {
      "name": "Wrong role (403)",
      "steps": [
        {
          "from": "u",
          "to": "an",
          "label": "valid JWT",
          "kind": "ok",
          "note": "Identity verified as Alice (ROLE_USER)."
        },
        {
          "from": "an",
          "to": "az",
          "label": "check ADMIN",
          "note": "Endpoint requires ROLE_ADMIN."
        },
        {
          "from": "az",
          "to": "u",
          "label": "403 Forbidden",
          "kind": "err",
          "note": "Alice is known, but not allowed here."
        }
      ]
    }
  ]
};
