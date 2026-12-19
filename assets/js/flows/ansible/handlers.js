FLOWS["ansible/handlers"] = {
  "title": "Two config changes, one restart",
  "nodes": [
    {
      "id": "t1",
      "label": "template nginx.conf",
      "sub": "changed",
      "icon": "📝",
      "w": 180,
      "x": 140,
      "y": 100
    },
    {
      "id": "t2",
      "label": "template site.conf",
      "sub": "changed",
      "icon": "📝",
      "w": 180,
      "x": 140,
      "y": 250
    },
    {
      "id": "t3",
      "label": "copy robots.txt",
      "sub": "ok (no change)",
      "icon": "📄",
      "w": 180,
      "x": 140,
      "y": 400
    },
    {
      "id": "queue",
      "label": "Notified handlers",
      "sub": "deduplicated",
      "icon": "📬",
      "w": 180,
      "x": 480,
      "y": 250
    },
    {
      "id": "h",
      "label": "Restart nginx",
      "sub": "handler",
      "icon": "🔄",
      "x": 820,
      "y": 250,
      "w": 160
    },
    {
      "id": "rescue",
      "label": "rescue: rollback",
      "icon": "🛟",
      "x": 820,
      "y": 430,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "notify",
      "steps": [
        {
          "from": "t1",
          "to": "queue",
          "label": "notify: Restart nginx",
          "note": "A changed task notifies the handler…"
        },
        {
          "from": "t2",
          "to": "queue",
          "label": "notify: Restart nginx",
          "note": "…another one notifies the same handler."
        },
        {
          "from": "t3",
          "to": "queue",
          "label": "no change → no notify",
          "kind": "ok",
          "note": "Unchanged tasks don't notify."
        },
        {
          "from": "queue",
          "to": "h",
          "label": "run once at end of play",
          "kind": "ok",
          "note": "The handler runs once after all tasks, not twice.",
          "vars": {
            "nginx_restarts": "1"
          }
        }
      ]
    },
    {
      "name": "block / rescue",
      "steps": [
        {
          "at": "t2",
          "label": "deploy step fails",
          "kind": "err",
          "note": "A task inside a block fails (health check never returns 200)."
        },
        {
          "from": "t2",
          "to": "rescue",
          "label": "jump to rescue",
          "kind": "warn",
          "note": "Rescue tasks run like a catch block: switch symlink back to previous release.",
          "vars": {
            "Release": "rolled back"
          }
        },
        {
          "at": "rescue",
          "label": "always: notify chat",
          "kind": "ok",
          "note": "Always runs regardless, like finally.",
          "vars": {
            "Team": "notified"
          }
        }
      ]
    }
  ]
};
