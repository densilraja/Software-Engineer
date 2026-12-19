FLOWS["security"] = {
  "title": "Ravi checks his order: every layer that protects that request",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "Bearer token",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 155
    },
    {
      "id": "tls",
      "label": "TLS / WAF",
      "sub": "HTTPS + CORS",
      "icon": "🛡️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 155
    },
    {
      "id": "auth",
      "label": "Auth Filter",
      "sub": "JWT + RBAC",
      "icon": "🔑",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 155
    },
    {
      "id": "api",
      "label": "order-service",
      "sub": "param SQL",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 155
    },
    {
      "id": "db",
      "label": "Database",
      "sub": "least privilege",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Protected request",
      "steps": [
        {
          "from": "c",
          "to": "tls",
          "label": "HTTPS + Bearer token",
          "note": "TLS encrypts the request on public Wi-Fi. The WAF blocks known attack patterns.",
          "vars": {
            "User": "ravi",
            "Role": "USER"
          }
        },
        {
          "from": "tls",
          "to": "auth",
          "label": "verify JWT",
          "note": "Spring Security checks the signature, expiry and roles."
        },
        {
          "from": "auth",
          "to": "api",
          "label": "USER, owns order #48213",
          "note": "Only an authorised request reaches the controller, and the service checks Ravi owns this order."
        },
        {
          "from": "api",
          "to": "db",
          "label": "prepared statement",
          "note": "The query uses bound parameters, so input can never become SQL. The DB user can only read and write orders.",
          "kind": "ok"
        }
      ]
    }
  ]
};
