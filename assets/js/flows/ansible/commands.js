FLOWS["ansible/commands"] = {
  "title": "Safe rollout: syntax-check → check/diff on one host → serial run",
  "nodes": [
    {
      "id": "cli",
      "label": "ansible-playbook",
      "icon": "⌨️",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "lint",
      "label": "--syntax-check / lint",
      "icon": "🧹",
      "w": 190,
      "x": 420,
      "y": 80
    },
    {
      "id": "web1",
      "label": "web1",
      "sub": "--check --diff --limit",
      "icon": "🧪",
      "w": 180,
      "x": 420,
      "y": 250
    },
    {
      "id": "all",
      "label": "all web hosts",
      "sub": "serial: 1",
      "icon": "🖥️",
      "w": 160,
      "x": 420,
      "y": 420
    },
    {
      "id": "vault",
      "label": "vault password",
      "sub": "--vault-password-file",
      "icon": "🔐",
      "w": 200,
      "x": 820,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Rollout",
      "steps": [
        {
          "from": "cli",
          "to": "lint",
          "label": "site.yml --syntax-check; ansible-lint",
          "note": "Catch mistakes without touching hosts."
        },
        {
          "from": "vault",
          "to": "cli",
          "label": "decrypt secrets in memory",
          "note": "Decrypt secrets in memory"
        },
        {
          "from": "cli",
          "to": "web1",
          "label": "--check --diff --limit web1",
          "kind": "warn",
          "note": "Dry run on one host: see exactly what would change.",
          "vars": {
            "Hosts_changed": "0 (dry run)"
          }
        },
        {
          "from": "cli",
          "to": "web1",
          "label": "real run --limit web1",
          "kind": "ok",
          "note": "Canary host.",
          "vars": {
            "Hosts_changed": "1 (canary)"
          }
        },
        {
          "from": "cli",
          "to": "all",
          "label": "run all (serial 1)",
          "kind": "ok",
          "note": "Then the rest, one at a time.",
          "vars": {
            "Hosts_changed": "all, one at a time"
          }
        }
      ]
    }
  ]
};
