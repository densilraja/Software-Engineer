FLOWS["java/encapsulation"] = {
  "title": "Encapsulation: every change goes through a guarded method",
  "nodes": [
    {
      "id": "client",
      "label": "Caller",
      "sub": "other class",
      "icon": "🧑‍💻",
      "x": 150,
      "y": 150
    },
    {
      "id": "hacker",
      "label": "Bad caller",
      "sub": "tries direct access",
      "icon": "😈",
      "x": 150,
      "y": 380,
      "kind": "bad"
    },
    {
      "id": "withdraw",
      "label": "withdraw()",
      "sub": "public method",
      "icon": "🚪",
      "x": 500,
      "y": 150
    },
    {
      "id": "getter",
      "label": "getBalance()",
      "sub": "public, read-only",
      "icon": "👀",
      "x": 500,
      "y": 380
    },
    {
      "id": "rules",
      "label": "Validation",
      "sub": "amount > 0, ≤ balance",
      "icon": "🛡️",
      "w": 170,
      "x": 760,
      "y": 110
    },
    {
      "id": "balance",
      "label": "balance",
      "sub": "private double",
      "icon": "🔒",
      "x": 830,
      "y": 290
    },
    {
      "id": "compiler",
      "label": "Compiler",
      "sub": "access check",
      "icon": "⚙️",
      "x": 150,
      "y": 265
    }
  ],
  "scenarios": [
    {
      "name": "Valid withdrawal",
      "steps": [
        {
          "from": "client",
          "to": "withdraw",
          "label": "withdraw(200)",
          "note": "Outside code can only use the public methods the class chooses to expose.",
          "code": "account.withdraw(200);"
        },
        {
          "from": "withdraw",
          "to": "rules",
          "label": "check rules",
          "note": "The method enforces the invariants: amount must be positive and not exceed the balance."
        },
        {
          "from": "rules",
          "to": "balance",
          "label": "balance -= 200",
          "kind": "ok",
          "note": "Only after validation is the private field changed.",
          "vars": {
            "Balance": "300"
          }
        },
        {
          "from": "client",
          "to": "getter",
          "label": "getBalance()",
          "note": "Reading is allowed through a getter…"
        },
        {
          "from": "balance",
          "to": "getter",
          "label": "300.0",
          "kind": "ok",
          "note": "…which returns a value, never a way to modify the field.",
          "vars": {
            "Read": "300.0"
          }
        }
      ]
    },
    {
      "name": "Rule violation",
      "steps": [
        {
          "from": "client",
          "to": "withdraw",
          "label": "withdraw(-5000)",
          "kind": "warn",
          "note": "A caller passes an invalid amount."
        },
        {
          "from": "withdraw",
          "to": "rules",
          "label": "check rules",
          "note": "Validation runs first."
        },
        {
          "from": "rules",
          "to": "client",
          "label": "IllegalArgumentException",
          "kind": "err",
          "note": "The object refuses.",
          "vars": {
            "Balance": "300 (unchanged)"
          }
        }
      ]
    },
    {
      "name": "Direct field access",
      "steps": [
        {
          "from": "hacker",
          "to": "compiler",
          "label": "account.balance = -5000",
          "kind": "err",
          "note": "Someone tries to set the field directly.",
          "code": "account.balance = -5000; // balance has private access in Account"
        },
        {
          "at": "compiler",
          "label": "compile error",
          "kind": "err",
          "note": "Private fields are invisible outside the class, so this doesn't even compile.",
          "vars": {
            "Result": "compile error"
          }
        }
      ]
    }
  ]
};
