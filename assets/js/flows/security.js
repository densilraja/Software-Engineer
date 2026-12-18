FLOWS["security"] = {
  "title": "Defense-in-depth request path",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "browser/app",
      "icon": "💻",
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
      "label": "API Service",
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
          "label": "HTTPS + Bearer",
          "note": "TLS encrypts the payload and headers in transit; WAF blocks obvious probes."
        },
        {
          "from": "tls",
          "to": "auth",
          "label": "verify token",
          "note": "SecurityFilterChain verifies the JWT signature, expiry and required role."
        },
        {
          "from": "auth",
          "to": "api",
          "label": "ROLE_USER OK",
          "kind": "ok",
          "note": "Only authorized requests reach controller business logic."
        },
        {
          "from": "api",
          "to": "db",
          "label": "prepared stmt",
          "kind": "ok",
          "note": "Parameterized queries prevent SQL injection using a least-privilege DB account."
        }
      ]
    }
  ]
};
