FLOWS["ansible"] = {
  "title": "Setting up nginx on the food app's web servers with one playbook",
  "nodes": [
    {
      "id": "control",
      "label": "Control node",
      "sub": "ansible-playbook",
      "icon": "🧑‍✈️",
      "x": 120,
      "y": 260,
      "w": 160
    },
    {
      "id": "inventory",
      "label": "Inventory",
      "sub": "[web] [db] groups",
      "icon": "📒",
      "x": 120,
      "y": 90
    },
    {
      "id": "playbook",
      "label": "site.yml",
      "sub": "plays · roles",
      "icon": "📜",
      "x": 120,
      "y": 430
    },
    {
      "id": "vault",
      "label": "Ansible Vault",
      "sub": "encrypted secrets",
      "icon": "🔐",
      "x": 380,
      "y": 430,
      "w": 160
    },
    {
      "id": "facts",
      "label": "Facts",
      "sub": "OS · IPs · CPUs",
      "icon": "🔎",
      "x": 380,
      "y": 90
    },
    {
      "id": "web1",
      "label": "web1",
      "sub": "Ubuntu",
      "icon": "🖥️",
      "x": 680,
      "y": 120
    },
    {
      "id": "web2",
      "label": "web2",
      "sub": "Ubuntu",
      "icon": "🖥️",
      "x": 680,
      "y": 260
    },
    {
      "id": "db1",
      "label": "db1",
      "sub": "PostgreSQL",
      "icon": "🗄️",
      "x": 680,
      "y": 400
    },
    {
      "id": "handler",
      "label": "Handler",
      "sub": "restart nginx",
      "icon": "🔁",
      "x": 900,
      "y": 190
    }
  ],
  "scenarios": [
    {
      "name": "Run a playbook",
      "steps": [
        {
          "from": "inventory",
          "to": "control",
          "label": "hosts: web",
          "note": "The inventory lists hosts and groups (static INI/YAML or dynamic from AWS)."
        },
        {
          "from": "playbook",
          "to": "control",
          "label": "roles: nginx",
          "note": "A playbook maps groups of hosts to tasks."
        },
        {
          "from": "vault",
          "to": "control",
          "label": "decrypt db_password",
          "note": "Secrets are stored encrypted in git and decrypted at runtime."
        },
        {
          "from": "control",
          "to": [
            "web1",
            "web2"
          ],
          "label": "SSH",
          "note": "No agent on the targets, only SSH and Python.",
          "vars": {
            "Hosts": "web1, web2"
          }
        },
        {
          "from": "web1",
          "to": "facts",
          "label": "gather_facts",
          "note": "The setup module collects facts you can use in templates and conditions."
        },
        {
          "from": "control",
          "to": [
            "web1",
            "web2"
          ],
          "label": "apt: nginx state=present",
          "note": "Each task runs a module (apt, copy, template, service) which is pushed, executed and removed."
        },
        {
          "from": "web1",
          "to": "control",
          "label": "ok (already installed)",
          "kind": "ok",
          "note": "Idempotent: modules check current state first.",
          "vars": {
            "web1": "ok (already there)"
          }
        },
        {
          "from": "control",
          "to": [
            "web1",
            "web2"
          ],
          "label": "template: nginx.conf.j2",
          "note": "Jinja2 templates render per host with variables and facts."
        },
        {
          "from": "web2",
          "to": "handler",
          "label": "changed → notify",
          "kind": "warn",
          "note": "Only because the config changed, a handler is notified.",
          "vars": {
            "web2": "changed"
          }
        },
        {
          "from": "handler",
          "to": "web2",
          "label": "service nginx restarted",
          "note": "Handlers run once at the end of the play, however many tasks notified them.",
          "vars": {
            "nginx_restarted": "web2 only"
          }
        },
        {
          "from": "control",
          "to": "db1",
          "label": "play 2: hosts: db",
          "note": "Another play targets the db group.",
          "vars": {
            "Next": "db play"
          }
        }
      ]
    }
  ]
};
