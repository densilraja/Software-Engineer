FLOWS["ansible/ad-hoc-modules"] = {
  "title": "Idempotency: modules check before they change",
  "nodes": [
    {
      "id": "cmd",
      "label": "ad-hoc",
      "sub": "-m apt name=nginx",
      "icon": "⌨️",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "mod",
      "label": "apt module",
      "sub": "on web1",
      "icon": "🧩",
      "x": 400,
      "y": 250
    },
    {
      "id": "check",
      "label": "Installed?",
      "sub": "dpkg query",
      "icon": "❓",
      "x": 650,
      "y": 120
    },
    {
      "id": "install",
      "label": "apt-get install",
      "icon": "📥",
      "x": 650,
      "y": 380
    },
    {
      "id": "out",
      "label": "Result",
      "icon": "📊",
      "x": 880,
      "y": 250,
      "w": 130
    },
    {
      "id": "shell",
      "label": "shell module",
      "sub": "init-db",
      "icon": "🐚",
      "x": 400,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "First run",
      "steps": [
        {
          "from": "cmd",
          "to": "mod",
          "label": "state=present",
          "note": "Ad-hoc runs one module against a host pattern.",
          "code": "ansible web -m ansible.builtin.apt -a \"name=nginx state=present\" -b"
        },
        {
          "from": "mod",
          "to": "check",
          "label": "is nginx installed?",
          "note": "The module first inspects current state."
        },
        {
          "from": "check",
          "to": "install",
          "label": "no → install",
          "note": "No → install"
        },
        {
          "from": "install",
          "to": "out",
          "label": "CHANGED",
          "kind": "warn",
          "note": "Something changed on the host.",
          "vars": {
            "Result": "CHANGED (installed)"
          }
        }
      ]
    },
    {
      "name": "Second run",
      "steps": [
        {
          "from": "cmd",
          "to": "mod",
          "label": "same command",
          "note": "Same command"
        },
        {
          "from": "mod",
          "to": "check",
          "label": "is nginx installed?",
          "note": "Is nginx installed?"
        },
        {
          "from": "check",
          "to": "out",
          "label": "yes → SUCCESS (changed=false)",
          "kind": "ok",
          "note": "Idempotent: no action, safe to run any number of times.",
          "vars": {
            "Result": "SUCCESS, changed=false"
          }
        },
        {
          "from": "shell",
          "to": "out",
          "label": "always CHANGED",
          "kind": "err",
          "note": "Shell/command can't know state, guard them with creates: or changed_when:.",
          "vars": {
            "shell_task": "CHANGED every run"
          }
        }
      ]
    }
  ]
};
