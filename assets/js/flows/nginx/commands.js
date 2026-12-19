FLOWS["nginx/commands"] = {
  "title": "Safe change",
  "nodes": [
    {
      "id": "edit",
      "label": "Edit config",
      "sub": "sites-available",
      "icon": "✏️",
      "x": 140,
      "y": 260
    },
    {
      "id": "test",
      "label": "nginx -t",
      "sub": "check",
      "icon": "🧪",
      "x": 380,
      "y": 260
    },
    {
      "id": "reload",
      "label": "reload",
      "sub": "new workers",
      "icon": "🔄",
      "x": 620,
      "y": 260
    },
    {
      "id": "fail",
      "label": "Error",
      "sub": "line 12",
      "icon": "⛔",
      "x": 380,
      "y": 440
    },
    {
      "id": "live",
      "label": "Live",
      "sub": "no downtime",
      "icon": "✅",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Change a site",
      "steps": [
        {
          "from": "edit",
          "to": "test",
          "label": "test first",
          "note": "nginx reads every file and checks syntax.",
          "vars": {
            "Check": "running"
          }
        },
        {
          "from": "test",
          "to": "fail",
          "label": "typo",
          "note": "A typo is caught here and the running server is untouched.",
          "kind": "err",
          "vars": {
            "Result": "error line 14, old config still live"
          }
        },
        {
          "from": "test",
          "to": "reload",
          "label": "ok",
          "note": "Once the test passes, reload.",
          "vars": {
            "Result": "ok"
          }
        },
        {
          "from": "reload",
          "to": "live",
          "label": "applied",
          "note": "New workers use the new config.",
          "kind": "ok",
          "code": "sudo nginx -t && sudo systemctl reload nginx",
          "lang": "bash",
          "vars": {
            "Live": "new config, 0 dropped requests"
          }
        }
      ]
    }
  ]
};
