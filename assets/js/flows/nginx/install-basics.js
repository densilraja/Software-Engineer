FLOWS["nginx/install-basics"] = {
  "title": "Master and workers",
  "nodes": [
    {
      "id": "master",
      "label": "Master",
      "sub": "reads config",
      "icon": "👑",
      "x": 360,
      "y": 100
    },
    {
      "id": "w1",
      "label": "Worker 1",
      "sub": "event loop",
      "icon": "⚙️",
      "x": 200,
      "y": 300
    },
    {
      "id": "w2",
      "label": "Worker 2",
      "sub": "event loop",
      "icon": "⚙️",
      "x": 520,
      "y": 300
    },
    {
      "id": "conns",
      "label": "Clients",
      "sub": "thousands",
      "icon": "👥",
      "x": 360,
      "y": 460
    },
    {
      "id": "conf",
      "label": "nginx.conf",
      "sub": "sites-enabled",
      "icon": "📄",
      "x": 700,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Reload without downtime",
      "steps": [
        {
          "from": "conf",
          "to": "master",
          "label": "nginx -t, reload",
          "note": "The master re-reads and checks the config.",
          "vars": {
            "Config": "valid"
          }
        },
        {
          "from": "master",
          "to": "w1",
          "label": "new workers",
          "note": "It starts new workers with the new config.",
          "vars": {
            "New_workers": "2"
          }
        },
        {
          "from": "master",
          "to": "w2",
          "label": "old workers finish",
          "note": "Old workers stop taking new connections and exit once their requests finish.",
          "kind": "ok",
          "vars": {
            "Old_workers": "finishing"
          }
        },
        {
          "from": "conns",
          "to": "w1",
          "label": "served",
          "note": "Clients never see a gap.",
          "kind": "ok",
          "code": "sudo nginx -t && sudo systemctl reload nginx",
          "lang": "bash",
          "vars": {
            "Downtime": "0"
          }
        }
      ]
    }
  ]
};
