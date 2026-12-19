FLOWS["spring-boot/security-jwt"] = {
  "title": "Login, then a JWT verified by the filter chain on every call",
  "nodes": [
    {
      "id": "client",
      "label": "Client app",
      "sub": "stores token",
      "icon": "📱",
      "x": 90,
      "y": 240
    },
    {
      "id": "idp",
      "label": "Auth server",
      "sub": "Keycloak / Cognito",
      "icon": "🪪",
      "w": 170,
      "x": 90,
      "y": 440
    },
    {
      "id": "chain",
      "label": "Security filter chain",
      "sub": "BearerTokenAuthFilter",
      "icon": "🧱",
      "w": 210,
      "x": 380,
      "y": 240
    },
    {
      "id": "jwks",
      "label": "JWKS",
      "sub": "public keys (cached)",
      "icon": "🔑",
      "w": 170,
      "x": 380,
      "y": 60
    },
    {
      "id": "authz",
      "label": "AuthorizationFilter",
      "sub": "rules · @PreAuthorize",
      "icon": "🚧",
      "w": 200,
      "x": 660,
      "y": 240
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@AuthenticationPrincipal",
      "icon": "🌐",
      "w": 190,
      "x": 880,
      "y": 90
    },
    {
      "id": "ctx",
      "label": "SecurityContext",
      "sub": "user u42 · ROLE_USER",
      "icon": "👤",
      "w": 190,
      "x": 660,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Allowed",
      "steps": [
        {
          "from": "client",
          "to": "idp",
          "label": "login (OIDC)",
          "note": "The user signs in at the identity provider.",
          "vars": {
            "User": "Ravi logs in"
          }
        },
        {
          "from": "idp",
          "to": "client",
          "label": "access JWT (15 min) + refresh",
          "kind": "ok",
          "note": "The token is signed with the IdP's private key.",
          "vars": {
            "Token": "valid 15 min"
          }
        },
        {
          "from": "client",
          "to": "chain",
          "label": "GET /api/orders · Bearer eyJ…",
          "note": "Every request carries the token; no server session.",
          "vars": {
            "Request": "GET /api/orders"
          }
        },
        {
          "from": "chain",
          "to": "jwks",
          "label": "verify signature (kid k1)",
          "note": "The public key is fetched once and cached."
        },
        {
          "at": "chain",
          "label": "exp, iss, aud ok",
          "kind": "ok",
          "note": "Claims are validated.",
          "vars": {
            "Checks": "exp, iss, aud ok"
          }
        },
        {
          "from": "chain",
          "to": "ctx",
          "label": "set Authentication",
          "note": "Roles from the token become GrantedAuthorities.",
          "vars": {
            "Roles": "ROLE_USER"
          }
        },
        {
          "from": "authz",
          "to": "ctrl",
          "label": "authenticated ✓",
          "kind": "ok",
          "note": "The request reaches the controller.",
          "vars": {
            "Result": "Ravi sees his orders"
          }
        }
      ]
    },
    {
      "name": "Rejected",
      "steps": [
        {
          "from": "client",
          "to": "chain",
          "label": "token expired",
          "note": "The token is 20 minutes old.",
          "vars": {
            "Token_age": "20 min"
          }
        },
        {
          "from": "chain",
          "to": "client",
          "label": "401 + WWW-Authenticate",
          "kind": "err",
          "note": "Authentication failed; the client should refresh the token.",
          "vars": {
            "Result": "401, refresh the token"
          }
        },
        {
          "from": "client",
          "to": "chain",
          "label": "DELETE /api/orders/9 (USER)",
          "note": "Valid token, but only ROLE_USER."
        },
        {
          "from": "chain",
          "to": "authz",
          "label": "authenticated",
          "kind": "ok",
          "note": "Identity is fine.",
          "vars": {
            "Who": "Ravi (USER)"
          }
        },
        {
          "from": "authz",
          "to": "client",
          "label": "403 Forbidden",
          "kind": "err",
          "note": "The rule requires ADMIN for DELETE.",
          "vars": {
            "Result": "403, only ADMIN can delete"
          }
        }
      ]
    }
  ]
};
