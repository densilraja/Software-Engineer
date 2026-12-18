FLOWS["microservices/service-mesh"] = {
  "title": "mTLS between sidecars and a 90/10 canary",
  "nodes": [
    {
      "id": "cp",
      "label": "Control plane",
      "sub": "Istiod: config + certs",
      "icon": "🧠",
      "w": 200,
      "x": 500,
      "y": 60
    },
    {
      "id": "app1",
      "label": "order app",
      "sub": "plain HTTP to localhost",
      "icon": "🛒",
      "w": 160,
      "x": 110,
      "y": 300
    },
    {
      "id": "env1",
      "label": "Envoy sidecar",
      "sub": "order pod",
      "icon": "🛡️",
      "w": 160,
      "x": 330,
      "y": 300
    },
    {
      "id": "env2",
      "label": "Envoy (payment v1)",
      "sub": "90%",
      "icon": "🛡️",
      "w": 180,
      "x": 660,
      "y": 220
    },
    {
      "id": "env3",
      "label": "Envoy (payment v2)",
      "sub": "10% canary",
      "icon": "🛡️",
      "w": 180,
      "x": 660,
      "y": 420
    },
    {
      "id": "v1",
      "label": "payment v1",
      "sub": "",
      "icon": "💳",
      "x": 890,
      "y": 220
    },
    {
      "id": "v2",
      "label": "payment v2",
      "sub": "new",
      "icon": "🆕",
      "x": 890,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "mTLS & routing",
      "steps": [
        {
          "from": "cp",
          "to": [
            "env1",
            "env2",
            "env3"
          ],
          "label": "certs + routes (90/10)",
          "note": "The control plane pushes identities and VirtualService rules to every proxy."
        },
        {
          "from": "app1",
          "to": "env1",
          "label": "POST payment/charge",
          "note": "The app makes an ordinary HTTP call; iptables redirects it to the sidecar."
        },
        {
          "at": "env1",
          "label": "pick subset by weight → v1",
          "note": "Traffic split happens in the proxy."
        },
        {
          "from": "env1",
          "to": "env2",
          "label": "mTLS (SPIFFE identity)",
          "kind": "ok",
          "note": "Encrypted and mutually authenticated automatically."
        },
        {
          "at": "env2",
          "label": "policy: order-service allowed ✓",
          "kind": "ok",
          "note": "Authorization based on workload identity."
        },
        {
          "from": "env2",
          "to": "v1",
          "label": "localhost → app",
          "kind": "ok",
          "note": "Metrics and trace spans recorded by both proxies."
        }
      ]
    },
    {
      "name": "Canary problem",
      "steps": [
        {
          "from": "env1",
          "to": "env3",
          "label": "10% of calls → v2",
          "note": "Some requests reach the canary."
        },
        {
          "from": "v2",
          "to": "env3",
          "label": "503 errors",
          "kind": "err",
          "note": "The new version is buggy."
        },
        {
          "from": "env3",
          "to": "env1",
          "label": "retry other endpoint",
          "kind": "warn",
          "note": "Configured retries hide some failures from users."
        },
        {
          "from": "cp",
          "to": "env1",
          "label": "weights 100/0 (rollback)",
          "kind": "ok",
          "note": "Shift traffic back by changing config, no redeploy of apps."
        }
      ]
    }
  ]
};
