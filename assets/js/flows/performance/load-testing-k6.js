FLOWS["performance/load-testing-k6"] = {
  "title": "k6 ramping traffic to find the saturation knee",
  "nodes": [
    {
      "id": "k6",
      "label": "k6 Runner",
      "sub": "10 -> 500 VUs",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "api",
      "label": "Staging API",
      "sub": "2 pods",
      "icon": "🖥️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "Staging DB",
      "sub": "seeded 5M rows",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Find breaking point",
      "steps": [
        {
          "from": "k6",
          "to": "api",
          "label": "100 VUs",
          "kind": "ok",
          "note": "Warm-up traffic: p95 sits at 45ms.",
          "vars": {
            "VUs": "100",
            "p95": "45ms"
          }
        },
        {
          "from": "api",
          "to": "db",
          "label": "350 VUs (knee)",
          "kind": "warn",
          "note": "DB CPU hits 85%; p95 jumps to 420ms.",
          "vars": {
            "VUs": "350",
            "p95": "420ms"
          }
        },
        {
          "from": "k6",
          "to": "api",
          "label": "500 VUs (fail)",
          "kind": "err",
          "note": "k6 threshold p(95)<250 fails cleanly before launch.",
          "vars": {
            "VUs": "500",
            "p95": "1.9s"
          }
        }
      ]
    }
  ]
};
