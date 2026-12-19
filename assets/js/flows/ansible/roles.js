FLOWS["ansible/roles"] = {
  "title": "Playbook applies roles; role dependencies run first",
  "nodes": [
    {
      "id": "pb",
      "label": "site.yml",
      "sub": "roles: [common, app]",
      "icon": "📘",
      "w": 180,
      "x": 130,
      "y": 250
    },
    {
      "id": "galaxy",
      "label": "Galaxy",
      "sub": "requirements.yml",
      "icon": "🌌",
      "x": 130,
      "y": 430
    },
    {
      "id": "common",
      "label": "role: common",
      "sub": "users, ntp",
      "icon": "🧱",
      "w": 160,
      "x": 430,
      "y": 100
    },
    {
      "id": "java",
      "label": "role: java",
      "sub": "dependency (meta)",
      "icon": "☕",
      "w": 170,
      "x": 430,
      "y": 280
    },
    {
      "id": "app",
      "label": "role: app",
      "sub": "tasks · templates · handlers",
      "icon": "📦",
      "w": 210,
      "x": 760,
      "y": 280
    },
    {
      "id": "host",
      "label": "web hosts",
      "icon": "🖥️",
      "x": 760,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Apply roles",
      "steps": [
        {
          "from": "galaxy",
          "to": "pb",
          "label": "ansible-galaxy install -r",
          "note": "Third-party roles and collections are installed first."
        },
        {
          "from": "pb",
          "to": "common",
          "label": "1. common",
          "note": "Roles run in the order listed."
        },
        {
          "from": "pb",
          "to": "app",
          "label": "2. app (needs java)",
          "note": "App's meta/main.yml declares a dependency…",
          "vars": {
            "Running": "app role"
          }
        },
        {
          "from": "app",
          "to": "java",
          "label": "dependency runs first",
          "note": "…so java runs before app's tasks.",
          "vars": {
            "Ran_first": "java"
          }
        },
        {
          "from": "app",
          "to": "host",
          "label": "tasks, templates, handlers",
          "kind": "ok",
          "note": "Everything the app needs, packaged and reusable across projects."
        }
      ]
    }
  ]
};
