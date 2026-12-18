FLOWS["security/spring-security"] = {
  "title": "Spring SecurityFilterChain",
  "nodes": [
    {
      "id": "req",
      "label": "HTTP Request",
      "sub": "Bearer JWT",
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
          "label": "parse header",
          "note": "JwtFilter extracts and verifies the Bearer token."
        },
        {
          "from": "f1",
          "to": "ctx",
          "label": "setAuthentication",
          "note": "Populates user identity and roles for the current thread."
        },
        {
          "from": "f1",
          "to": "ctrl",
          "label": "chain.doFilter",
          "kind": "ok",
          "note": "AuthorizationFilter and @PreAuthorize verify access; controller runs."
        }
      ]
    }
  ]
};
