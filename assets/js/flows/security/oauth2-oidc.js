FLOWS["security/oauth2-oidc"] = {
  "title": "\"Continue with Google\" on the food app",
  "nodes": [
    {
      "id": "u",
      "label": "Ravi's browser",
      "sub": "user",
      "icon": "👤",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 155
    },
    {
      "id": "app",
      "label": "Food app",
      "sub": "client",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 740,
      "y": 155
    },
    {
      "id": "idp",
      "label": "Google",
      "sub": "identity provider",
      "icon": "🔑",
      "w": 152,
      "h": 62,
      "x": 260,
      "y": 355
    },
    {
      "id": "api",
      "label": "Food app API",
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
          "label": "redirect with code challenge",
          "note": "The app sends Ravi to Google with a hash of a secret it keeps.",
          "vars": {
            "Logged_in": "no"
          }
        },
        {
          "from": "u",
          "to": "idp",
          "label": "login + consent",
          "note": "Ravi signs in on Google's own page. The food app never sees his Google password."
        },
        {
          "from": "idp",
          "to": "app",
          "label": "one time code",
          "note": "Google redirects back with a short lived code."
        },
        {
          "from": "app",
          "to": "idp",
          "label": "code + verifier",
          "note": "The app proves it started the flow and gets an ID token (who Ravi is) and an access token.",
          "vars": {
            "Logged_in": "yes"
          }
        },
        {
          "from": "app",
          "to": "api",
          "label": "Bearer access token",
          "note": "Ravi is signed in to the food app.",
          "kind": "ok"
        }
      ]
    }
  ]
};
