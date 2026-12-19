FLOWS["security/authn-vs-authz"] = {
  "title": "Ravi tries the admin refunds page",
  "nodes": [
    {
      "id": "u",
      "label": "Ravi",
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
      "label": "/admin/refunds",
      "sub": "admin only",
      "icon": "🗄️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Wrong role (403)",
      "steps": [
        {
          "from": "u",
          "to": "an",
          "label": "valid JWT",
          "note": "Authentication: who are you? Ravi, role USER.",
          "vars": {
            "Who": "ravi",
            "Role": "USER",
            "Result": "-"
          }
        },
        {
          "from": "an",
          "to": "az",
          "label": "needs ADMIN",
          "note": "Authorisation: may you do this? The page needs ADMIN."
        },
        {
          "from": "az",
          "to": "u",
          "label": "403 Forbidden",
          "note": "We know who Ravi is, he just is not allowed here.",
          "kind": "err",
          "vars": {
            "Result": "403"
          }
        }
      ]
    },
    {
      "name": "Missing token (401)",
      "steps": [
        {
          "from": "u",
          "to": "an",
          "label": "no Authorization header",
          "note": "His session expired and the app forgot to send a token.",
          "vars": {
            "Who": "unknown",
            "Result": "-"
          }
        },
        {
          "from": "an",
          "to": "u",
          "label": "401 Unauthorized",
          "note": "We do not know who this is, so authorisation never runs.",
          "kind": "err",
          "vars": {
            "Result": "401"
          }
        }
      ]
    }
  ]
};
