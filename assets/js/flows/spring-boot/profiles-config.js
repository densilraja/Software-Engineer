FLOWS["spring-boot/profiles-config"] = {
  "title": "Resolving app.payment.base-url in prod",
  "nodes": [
    {
      "id": "jar",
      "label": "application.yml",
      "sub": "sandbox URL",
      "icon": "📄",
      "w": 170,
      "x": 120,
      "y": 70
    },
    {
      "id": "prof",
      "label": "prod profile doc",
      "sub": "api.pay.example",
      "icon": "🏷️",
      "w": 170,
      "x": 120,
      "y": 200
    },
    {
      "id": "env",
      "label": "Env variable",
      "sub": "APP_PAYMENT_TIMEOUT=5s",
      "icon": "🌱",
      "w": 200,
      "x": 120,
      "y": 330
    },
    {
      "id": "cli",
      "label": "Command line",
      "sub": "--server.port=9090",
      "icon": "⌨️",
      "w": 180,
      "x": 120,
      "y": 455
    },
    {
      "id": "envobj",
      "label": "Environment",
      "sub": "ordered property sources",
      "icon": "🧮",
      "w": 200,
      "x": 460,
      "y": 260
    },
    {
      "id": "props",
      "label": "PaymentProps",
      "sub": "@ConfigurationProperties",
      "icon": "🧾",
      "w": 200,
      "x": 800,
      "y": 120
    },
    {
      "id": "bean",
      "label": "PaymentGateway",
      "sub": "@Profile(\"!dev\")",
      "icon": "💳",
      "w": 180,
      "x": 800,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Prod startup",
      "steps": [
        {
          "from": "jar",
          "to": "envobj",
          "label": "base-url = sandbox",
          "note": "Packaged defaults are loaded first.",
          "vars": {
            "base_url": "sandbox"
          }
        },
        {
          "from": "prof",
          "to": "envobj",
          "label": "base-url = api.pay.example",
          "kind": "ok",
          "note": "SPRING_PROFILES_ACTIVE=prod activates the prod document, which overrides the default.",
          "vars": {
            "base_url": "api.pay.example"
          }
        },
        {
          "from": "env",
          "to": "envobj",
          "label": "timeout = 5s",
          "kind": "ok",
          "note": "Relaxed binding maps APP_PAYMENT_TIMEOUT to app.payment.timeout; env beats files.",
          "vars": {
            "timeout": "5s"
          }
        },
        {
          "from": "cli",
          "to": "envobj",
          "label": "server.port = 9090",
          "note": "Command-line args have the highest precedence.",
          "vars": {
            "port": "9090"
          }
        },
        {
          "from": "envobj",
          "to": "props",
          "label": "bind + @Validated",
          "kind": "ok",
          "note": "Values bind into a typed record; a missing base-url fails startup early.",
          "vars": {
            "PaymentProps": "valid"
          }
        },
        {
          "from": "props",
          "to": "bean",
          "label": "HttpGateway(props)",
          "kind": "ok",
          "note": "Only the !dev bean is created in prod.",
          "vars": {
            "Gateway": "real (charges ₹598)"
          }
        }
      ]
    },
    {
      "name": "Dev profile",
      "steps": [
        {
          "at": "envobj",
          "label": "profiles.active=dev",
          "note": "A developer runs locally.",
          "vars": {
            "Profile": "dev"
          }
        },
        {
          "from": "jar",
          "to": "envobj",
          "label": "sandbox URL stays",
          "note": "No prod overrides apply."
        },
        {
          "at": "bean",
          "label": "FakeGateway (@Profile dev)",
          "kind": "warn",
          "note": "The fake gateway is registered instead; no real payments.",
          "vars": {
            "Gateway": "fake (no money moves)"
          }
        }
      ]
    }
  ]
};
