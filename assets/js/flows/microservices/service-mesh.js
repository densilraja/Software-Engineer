FLOWS["microservices/service-mesh"] = {
  "title": "Mesh sidecars: secure calls and a safe 10% rollout of payment v2",
  "nodes": [
    {
      "id": "order",
      "label": "order-service",
      "sub": "app",
      "icon": "🧾",
      "x": 140,
      "y": 140
    },
    {
      "id": "sc1",
      "label": "Envoy sidecar",
      "sub": "order pod",
      "icon": "🛡️",
      "x": 140,
      "y": 380
    },
    {
      "id": "sc2",
      "label": "Envoy sidecar",
      "sub": "payment v1 pod",
      "icon": "🛡️",
      "x": 520,
      "y": 380
    },
    {
      "id": "pay1",
      "label": "payment v1",
      "sub": "90%",
      "icon": "💳",
      "x": 520,
      "y": 140
    },
    {
      "id": "pay2",
      "label": "payment v2",
      "sub": "10%",
      "icon": "💳",
      "x": 840,
      "y": 140
    },
    {
      "id": "cp",
      "label": "Istio control plane",
      "sub": "rules + certs",
      "icon": "🧭",
      "x": 840,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "mTLS between services",
      "steps": [
        {
          "at": "cp",
          "label": "push certs + routes",
          "note": "The control plane gives every sidecar a certificate and routing rules.",
          "vars": {
            "mTLS": "on",
            "v2_share": "0%"
          }
        },
        {
          "from": "order",
          "to": "sc1",
          "label": "call payment",
          "note": "order-service just calls http://payment. It has no TLS code."
        },
        {
          "from": "sc1",
          "to": "sc2",
          "label": "mutual TLS",
          "note": "The two sidecars prove who they are and encrypt the traffic."
        },
        {
          "from": "sc2",
          "to": "pay1",
          "label": "plain HTTP inside pod",
          "note": "The payment app also needs no TLS code.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Canary for payment v2",
      "steps": [
        {
          "at": "cp",
          "label": "route 10% to v2",
          "note": "The team ships a new payment version and sends only 10 percent of real orders to it.",
          "vars": {
            "v2_share": "10%"
          }
        },
        {
          "from": "sc1",
          "to": "pay2",
          "label": "1 in 10 orders",
          "note": "Ravi's order happens to go to v2."
        },
        {
          "at": "pay2",
          "label": "503 on 4% of calls",
          "note": "v2 has a bug with one card type. Only orders routed to v2 are affected.",
          "kind": "err",
          "vars": {
            "v2_errors": "4%"
          }
        },
        {
          "from": "sc1",
          "to": "pay1",
          "label": "retry on v1",
          "note": "The sidecar retries the failed call on v1, so Ravi's payment still goes through.",
          "kind": "warn"
        },
        {
          "at": "cp",
          "label": "weights back to 100/0",
          "note": "The team rolls back with a routing change in seconds. No redeploy, and 90 percent of users never noticed.",
          "kind": "ok",
          "vars": {
            "v2_share": "0%"
          }
        }
      ]
    }
  ]
};
