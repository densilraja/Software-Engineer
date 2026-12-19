FLOWS["backend-patterns/feature-flags"] = {
  "title": "5% gradual rollout & 1-second kill switch",
  "nodes": [
    {
      "id": "u",
      "label": "Shoppers",
      "sub": "userId hash",
      "icon": "👥",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "fl",
      "label": "Flag SDK",
      "sub": "in-memory rules",
      "icon": "🚦",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "v1",
      "label": "Old Checkout",
      "sub": "95% traffic",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "v2",
      "label": "New Checkout",
      "sub": "5% canary",
      "icon": "✨",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Ramp & kill switch",
      "steps": [
        {
          "from": "u",
          "to": "fl",
          "label": "hash(userId)%100",
          "note": "SDK evaluates locally in 0.01ms.",
          "vars": {
            "Rollout": "5%"
          }
        },
        {
          "from": "fl",
          "to": "v2",
          "label": "5% -> new",
          "kind": "warn",
          "note": "New checkout shows elevated errors in Grafana.",
          "vars": {
            "V2_Errors": "4%"
          }
        },
        {
          "from": "fl",
          "to": "v1",
          "label": "kill switch OFF",
          "kind": "ok",
          "note": "100% traffic returns to Old Checkout in <1s without redeploy!",
          "vars": {
            "Rollout": "0%",
            "Errors": "0%"
          }
        }
      ]
    }
  ]
};
