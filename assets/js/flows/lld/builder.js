FLOWS["lld/builder"] = {
  "title": "Building an immutable request step by step",
  "nodes": [
    {
      "id": "client",
      "label": "Client code",
      "sub": "fluent calls",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "builder",
      "label": "Builder",
      "sub": "mutable, temporary",
      "icon": "🧰",
      "w": 160,
      "x": 420,
      "y": 250
    },
    {
      "id": "defaults",
      "label": "Defaults",
      "sub": "GET, timeout 5s",
      "icon": "⚙️",
      "w": 160,
      "x": 420,
      "y": 70
    },
    {
      "id": "validate",
      "label": "build() validation",
      "sub": "cross-field rules",
      "icon": "✅",
      "w": 190,
      "x": 420,
      "y": 440
    },
    {
      "id": "product",
      "label": "HttpRequestSpec",
      "sub": "immutable",
      "icon": "📦",
      "w": 180,
      "x": 820,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Build",
      "steps": [
        {
          "from": "client",
          "to": "builder",
          "label": "builder(url)",
          "note": "Required parameters go to the builder's constructor.",
          "vars": {
            "URL": "/api/orders"
          }
        },
        {
          "from": "defaults",
          "to": "builder",
          "label": "pre-filled",
          "note": "Optional fields start with sensible defaults."
        },
        {
          "from": "client",
          "to": "builder",
          "label": ".method(\"POST\")",
          "note": "Each step returns the builder for chaining.",
          "vars": {
            "Method": "POST"
          }
        },
        {
          "from": "client",
          "to": "builder",
          "label": ".header(…).timeout(2s).body(json)",
          "note": "Named steps are self-documenting.",
          "vars": {
            "Timeout": "2s",
            "Body": "order JSON"
          }
        },
        {
          "from": "builder",
          "to": "validate",
          "label": ".build()",
          "note": "Rules across fields are checked once."
        },
        {
          "from": "validate",
          "to": "product",
          "label": "new HttpRequestSpec(this)",
          "kind": "ok",
          "note": "Fields are copied into a final, immutable object.",
          "vars": {
            "Request": "immutable, valid"
          }
        }
      ]
    },
    {
      "name": "Invalid",
      "steps": [
        {
          "from": "client",
          "to": "builder",
          "label": ".method(\"GET\").body(\"…\")",
          "note": "An inconsistent combination."
        },
        {
          "from": "builder",
          "to": "validate",
          "label": ".build()",
          "note": "Validation runs."
        },
        {
          "from": "validate",
          "to": "client",
          "label": "IllegalStateException",
          "kind": "err",
          "note": "A half-valid object never exists, unlike with setters.",
          "vars": {
            "Result": "IllegalStateException"
          }
        }
      ]
    }
  ]
};
