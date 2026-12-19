FLOWS["nginx/load-balancing"] = {
  "title": "Spreading requests",
  "nodes": [
    {
      "id": "lb",
      "label": "nginx",
      "sub": "upstream shop",
      "icon": "⚖️",
      "x": 200,
      "y": 260
    },
    {
      "id": "a",
      "label": "App A",
      "sub": "weight 3",
      "icon": "🍃",
      "x": 520,
      "y": 100
    },
    {
      "id": "b",
      "label": "App B",
      "sub": "max_fails 3",
      "icon": "🍃",
      "x": 520,
      "y": 260
    },
    {
      "id": "c",
      "label": "App C",
      "sub": "backup",
      "icon": "🍃",
      "x": 520,
      "y": 420
    },
    {
      "id": "users",
      "label": "Users",
      "sub": "traffic",
      "icon": "👥",
      "x": 200,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "One server fails",
      "steps": [
        {
          "from": "users",
          "to": "lb",
          "label": "requests",
          "note": "All traffic arrives at nginx.",
          "vars": {
            "Requests": "400 per sec"
          }
        },
        {
          "from": "lb",
          "to": "a",
          "label": "3 of every 4",
          "note": "Weight 3 sends most traffic to the bigger server.",
          "vars": {
            "App_A": "300 per sec"
          }
        },
        {
          "from": "lb",
          "to": "b",
          "label": "1 of 4",
          "note": "B gets the rest.",
          "vars": {
            "App_B": "100 per sec"
          }
        },
        {
          "at": "b",
          "label": "errors",
          "note": "B times out three times, so nginx skips it for 30 seconds.",
          "kind": "err",
          "vars": {
            "App_B": "skipped 30s"
          }
        },
        {
          "from": "lb",
          "to": "c",
          "label": "backup used",
          "note": "If both A and B are unavailable, the backup takes the traffic.",
          "kind": "warn",
          "code": "for i in $(seq 1 6); do curl -s http://localhost/whoami; done",
          "lang": "bash",
          "vars": {
            "Backup": "only if A and B fail"
          }
        }
      ]
    }
  ]
};
