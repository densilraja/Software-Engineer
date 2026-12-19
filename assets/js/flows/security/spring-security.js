FLOWS["security/spring-security"] = {
  "title": "Ravi's request through the Spring Security filter chain",
  "nodes": [
    {
      "id": "req",
      "label": "GET /orders/48213",
      "sub": "Ravi",
      "icon": "📨",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "f1",
      "label": "JwtFilter",
      "sub": "OncePerRequest",
      "icon": "🔑",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "ctx",
      "label": "SecurityContext",
      "sub": "ThreadLocal",
      "icon": "🪪",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@PreAuthorize",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Authenticated call",
      "steps": [
        {
          "from": "req",
          "to": "f1",
          "label": "read Bearer header",
          "note": "JwtFilter takes the token and checks the signature and expiry.",
          "vars": {
            "Principal": "-",
            "Authorities": "-"
          }
        },
        {
          "from": "f1",
          "to": "ctx",
          "label": "setAuthentication",
          "note": "Ravi and his role USER are stored for this request's thread.",
          "vars": {
            "Principal": "ravi",
            "Authorities": "ROLE_USER"
          }
        },
        {
          "from": "f1",
          "to": "ctrl",
          "label": "chain.doFilter",
          "note": "The authorization filter and @PreAuthorize(\"hasRole('USER')\") allow it. The controller runs.",
          "kind": "ok"
        }
      ]
    }
  ]
};
