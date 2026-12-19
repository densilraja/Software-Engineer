FLOWS["ansible/variables-facts"] = {
  "title": "Where app_port comes from: precedence and facts",
  "nodes": [
    {
      "id": "def",
      "label": "role defaults",
      "sub": "app_port: 80",
      "icon": "🔅",
      "x": 120,
      "y": 70
    },
    {
      "id": "gall",
      "label": "group_vars/all",
      "sub": "app_port: 8000",
      "icon": "🌍",
      "x": 120,
      "y": 190
    },
    {
      "id": "gweb",
      "label": "group_vars/web",
      "sub": "app_port: 8080",
      "icon": "👥",
      "x": 120,
      "y": 310
    },
    {
      "id": "host",
      "label": "host_vars/web1",
      "sub": "app_port: 9090",
      "icon": "🖥️",
      "x": 120,
      "y": 430
    },
    {
      "id": "extra",
      "label": "-e app_port=7000",
      "sub": "extra vars",
      "icon": "⭐",
      "w": 170,
      "x": 450,
      "y": 70
    },
    {
      "id": "final",
      "label": "Value used on web1",
      "icon": "🎯",
      "w": 180,
      "x": 450,
      "y": 300
    },
    {
      "id": "facts",
      "label": "facts (setup)",
      "sub": "os_family, vcpus, IPs",
      "icon": "🔎",
      "w": 180,
      "x": 800,
      "y": 150
    },
    {
      "id": "when",
      "label": "when: Debian",
      "sub": "conditional task",
      "icon": "🔀",
      "x": 800,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Precedence",
      "steps": [
        {
          "from": "def",
          "to": "final",
          "label": "80",
          "note": "Role defaults are the weakest.",
          "vars": {
            "app_port": "80"
          }
        },
        {
          "from": "gall",
          "to": "final",
          "label": "8000 overrides",
          "note": "8000 overrides",
          "vars": {
            "app_port": "8000"
          }
        },
        {
          "from": "gweb",
          "to": "final",
          "label": "8080 overrides",
          "note": "More specific group wins over all.",
          "vars": {
            "app_port": "8080"
          }
        },
        {
          "from": "host",
          "to": "final",
          "label": "9090 overrides",
          "kind": "ok",
          "note": "Host_vars beat group_vars.",
          "vars": {
            "app_port": "9090"
          }
        },
        {
          "from": "extra",
          "to": "final",
          "label": "7000 wins",
          "kind": "warn",
          "note": "Extra vars always win, handy for one-off overrides in CI.",
          "vars": {
            "app_port": "7000"
          }
        }
      ]
    },
    {
      "name": "Facts",
      "steps": [
        {
          "from": "facts",
          "to": "final",
          "label": "gather at play start",
          "note": "The setup module collects host details as ansible_facts."
        },
        {
          "from": "facts",
          "to": "when",
          "label": "os_family == Debian?",
          "note": "Facts drive conditionals…"
        },
        {
          "at": "when",
          "label": "apt on Ubuntu, dnf on RHEL",
          "kind": "ok",
          "note": "…so one playbook handles different OS families.",
          "vars": {
            "Package_tool": "apt or dnf"
          }
        }
      ]
    }
  ]
};
