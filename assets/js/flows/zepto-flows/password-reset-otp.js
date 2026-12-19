FLOWS["zepto-flows/password-reset-otp"] = {
  "title": "Reset a forgotten password",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "forgot password",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "api",
      "label": "PasswordReset",
      "sub": "service",
      "icon": "🔑",
      "x": 340,
      "y": 260
    },
    {
      "id": "otps",
      "label": "password_reset_otps",
      "sub": "hash, attempts",
      "icon": "🗄️",
      "x": 620,
      "y": 120,
      "w": 180
    },
    {
      "id": "ev",
      "label": "After commit",
      "sub": "async listener",
      "icon": "📣",
      "x": 620,
      "y": 400
    },
    {
      "id": "mail",
      "label": "Mailpit / SMTP",
      "sub": "email",
      "icon": "✉️",
      "x": 880,
      "y": 400
    },
    {
      "id": "tokens",
      "label": "refresh_tokens",
      "sub": "revoke all",
      "icon": "🎟️",
      "x": 880,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Request a code",
      "steps": [
        {
          "from": "user",
          "to": "api",
          "label": "POST /forgot-password",
          "note": "The response is always 200, so nobody can test which emails are registered."
        },
        {
          "from": "api",
          "to": "otps",
          "label": "save sha256(id:otp)",
          "note": "Old codes are invalidated; the new hash is saved with a 10 minute expiry."
        },
        {
          "from": "api",
          "to": "ev",
          "label": "PasswordResetOtpEvent",
          "note": "The event waits until the transaction commits."
        },
        {
          "from": "ev",
          "to": "mail",
          "label": "send 6 digit code",
          "note": "The async listener renders the template and sends the email.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Wrong code",
      "steps": [
        {
          "from": "user",
          "to": "api",
          "label": "otp 111111",
          "note": "The user types a wrong code."
        },
        {
          "from": "api",
          "to": "otps",
          "label": "attempts + 1",
          "note": "Constant-time compare fails; the attempt is saved even though we throw.",
          "kind": "warn"
        }
      ]
    },
    {
      "name": "Right code",
      "steps": [
        {
          "from": "user",
          "to": "api",
          "label": "otp 482915",
          "note": "The hashes match."
        },
        {
          "from": "api",
          "to": "otps",
          "label": "mark used",
          "note": "The code can never be used again."
        },
        {
          "from": "api",
          "to": "tokens",
          "label": "revoke all sessions",
          "note": "Every device is logged out; the user logs in with the new password.",
          "kind": "ok"
        }
      ]
    }
  ]
};
