FLOWS["kubernetes/cni-ebpf-cilium"] = {
  "title": "NetworkPolicy blocking unauthorized pod access",
  "nodes": [
    {
      "id": "ord",
      "label": "order-api",
      "sub": "app=order-api",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "cni",
      "label": "Cilium eBPF",
      "sub": "NetworkPolicy",
      "icon": "🛡️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "db",
      "label": "postgres",
      "sub": ":5432",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "bad",
      "label": "promo-pod",
      "sub": "compromised",
      "icon": "👾",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Allowed vs Blocked",
      "steps": [
        {
          "from": "ord",
          "to": "cni",
          "label": "TCP :5432",
          "note": "order-api matches podSelector app=order-api.",
          "vars": {
            "Policy": "ALLOW"
          }
        },
        {
          "from": "cni",
          "to": "db",
          "label": "forward",
          "kind": "ok",
          "note": "eBPF forwards packet directly to postgres.",
          "vars": {
            "Status": "Connected"
          }
        },
        {
          "from": "bad",
          "to": "cni",
          "label": "TCP :5432",
          "kind": "err",
          "note": "promo-pod tries to reach postgres — dropped at kernel level!",
          "vars": {
            "Policy": "DROP"
          }
        }
      ]
    }
  ]
};
