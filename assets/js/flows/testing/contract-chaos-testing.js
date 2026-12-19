FLOWS["testing/contract-chaos-testing"] = {
  "title": "Pact blocking a breaking API rename in CI",
  "nodes": [
    {
      "id": "co",
      "label": "order-svc",
      "sub": "consumer",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "br",
      "label": "Pact Broker",
      "sub": "contract JSON",
      "icon": "📜",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "pr",
      "label": "payments-svc",
      "sub": "provider CI",
      "icon": "💳",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Catch breaking rename",
      "steps": [
        {
          "from": "co",
          "to": "br",
          "label": "publish contract",
          "note": "Declares order-svc requires field `amountPaise`.",
          "vars": {
            "Contract": "v1"
          }
        },
        {
          "from": "br",
          "to": "pr",
          "label": "verify on PR",
          "kind": "err",
          "note": "Payments PR renamed it to `amount` -> Pact CI FAILS immediately!",
          "vars": {
            "CI": "BLOCKED"
          }
        },
        {
          "at": "pr",
          "label": "keep amountPaise",
          "kind": "ok",
          "note": "Provider stays backward-compatible; safe to deploy.",
          "vars": {
            "CI": "PASS"
          }
        }
      ]
    }
  ]
};
