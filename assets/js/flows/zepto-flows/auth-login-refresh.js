FLOWS["zepto-flows/auth-login-refresh"] = {
  "title": "Login, refresh and a stolen token",
  "nodes": [
    {
      "id": "spa",
      "label": "SPA",
      "sub": "memory token",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "rl",
      "label": "Rate limit",
      "sub": "5/min login",
      "icon": "🚦",
      "x": 300,
      "y": 100
    },
    {
      "id": "auth",
      "label": "AuthService",
      "sub": "BCrypt 12",
      "icon": "🔑",
      "x": 520,
      "y": 260
    },
    {
      "id": "users",
      "label": "users",
      "sub": "lockout cols",
      "icon": "🗄️",
      "x": 780,
      "y": 100
    },
    {
      "id": "tokens",
      "label": "refresh_tokens",
      "sub": "hash + family",
      "icon": "🎟️",
      "x": 780,
      "y": 260
    },
    {
      "id": "jwt",
      "label": "JwtService",
      "sub": "HS256",
      "icon": "✍️",
      "x": 780,
      "y": 420
    },
    {
      "id": "thief",
      "label": "Attacker",
      "sub": "copied cookie",
      "icon": "🦹",
      "x": 300,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Login",
      "steps": [
        {
          "from": "spa",
          "to": "rl",
          "label": "POST /auth/login",
          "note": "Five login attempts per minute per IP are allowed before 429."
        },
        {
          "from": "rl",
          "to": "auth",
          "label": "check password",
          "note": "BCrypt compares the password with the stored hash."
        },
        {
          "from": "auth",
          "to": "users",
          "label": "reset failed count",
          "note": "Correct password: the failure counter goes back to 0."
        },
        {
          "from": "auth",
          "to": "jwt",
          "label": "sign access token",
          "note": "15 minute JWT with user id, role and email."
        },
        {
          "from": "auth",
          "to": "tokens",
          "label": "store sha256(refresh)",
          "note": "A random refresh token is created; only its hash is saved, with a new family id."
        },
        {
          "from": "auth",
          "to": "spa",
          "label": "token + Set-Cookie",
          "note": "The access token is returned in JSON; the refresh token goes into the HttpOnly cookie.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Refresh",
      "steps": [
        {
          "from": "spa",
          "to": "auth",
          "label": "POST /auth/refresh",
          "note": "After 15 minutes the SPA gets a 401, so it calls refresh once. The browser attaches the cookie."
        },
        {
          "from": "auth",
          "to": "tokens",
          "label": "revoke old, issue new",
          "note": "The used token is revoked and a new one is issued in the same family.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Stolen token replayed",
      "steps": [
        {
          "from": "thief",
          "to": "auth",
          "label": "old refresh cookie",
          "note": "The attacker replays a token the real user already rotated.",
          "kind": "err"
        },
        {
          "from": "auth",
          "to": "tokens",
          "label": "revoke whole family",
          "note": "Reuse detected. Every token in the family is revoked in a separate transaction; both sessions must log in again.",
          "kind": "ok"
        }
      ]
    }
  ]
};
