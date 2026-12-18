FLOWS["security/oauth2-oidc"] = {
  "title": "Authorization Code + PKCE flow",
  "nodes": [
    {
      "id": "u",
      "label": "Browser",
      "sub": "user",
      "icon": "👤",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "app",
      "label": "Client App",
      "sub": "code_verifier",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "idp",
      "label": "Auth Server",
      "sub": "Google / Keycloak",
      "icon": "🔑",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "api",
      "label": "Resource API",
      "sub": "protected",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Login with PKCE",
      "steps": [
        {
          "from": "app",
          "to": "u",
          "label": "redirect + challenge",
          "note": "App redirects browser with SHA-256(code_verifier)."
        },
        {
          "from": "u",
          "to": "idp",
          "label": "login + consent",
          "note": "User authenticates directly at the Identity Provider."
        },
        {
          "from": "idp",
          "to": "app",
          "label": "auth code",
          "note": "Short-lived one-time code returns via callback URL."
        },
        {
          "from": "app",
          "to": "idp",
          "label": "code + verifier",
          "note": "App proves it initiated the flow and receives access + ID tokens."
        },
        {
          "from": "app",
          "to": "api",
          "label": "Bearer access_token",
          "kind": "ok",
          "note": "App calls the API on the user's behalf."
        }
      ]
    }
  ]
};
