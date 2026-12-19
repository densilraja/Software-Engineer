FLOWS["ansible/architecture-inventory"] = {
  "title": "Agentless push: inventory → SSH → run module → JSON result",
  "nodes": [
    {
      "id": "ctl",
      "label": "Control node",
      "sub": "ansible-playbook",
      "icon": "🎛️",
      "w": 170,
      "x": 130,
      "y": 250
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "aws_ec2 plugin",
      "icon": "📇",
      "x": 130,
      "y": 80
    },
    {
      "id": "aws",
      "label": "EC2 API",
      "sub": "tag:Env=prod",
      "icon": "☁️",
      "x": 420,
      "y": 80
    },
    {
      "id": "w1",
      "label": "web1",
      "sub": "SSH :22",
      "icon": "🖥️",
      "x": 720,
      "y": 120
    },
    {
      "id": "w2",
      "label": "web2",
      "sub": "SSH :22",
      "icon": "🖥️",
      "x": 720,
      "y": 260
    },
    {
      "id": "d1",
      "label": "db1",
      "sub": "SSH :22",
      "icon": "🗄️",
      "x": 720,
      "y": 400
    },
    {
      "id": "res",
      "label": "Results",
      "sub": "ok / changed / failed",
      "icon": "📊",
      "w": 170,
      "x": 400,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Run a task",
      "steps": [
        {
          "from": "inv",
          "to": "aws",
          "label": "list instances",
          "note": "Dynamic inventory asks the cloud which hosts exist right now."
        },
        {
          "from": "aws",
          "to": "ctl",
          "label": "groups: role_web, role_db",
          "note": "Hosts are grouped by tags.",
          "vars": {
            "Groups": "role_web, role_db"
          }
        },
        {
          "from": "ctl",
          "to": "w1",
          "label": "SSH: copy apt module",
          "note": "For each task, the module (Python) is copied to the host…"
        },
        {
          "from": "ctl",
          "to": "w2",
          "label": "SSH: in parallel (forks)",
          "note": "…on several hosts in parallel."
        },
        {
          "from": "w1",
          "to": "res",
          "label": "{changed: true}",
          "kind": "ok",
          "note": "The module runs, returns JSON, and is removed.",
          "vars": {
            "web1": "changed"
          }
        },
        {
          "from": "w2",
          "to": "res",
          "label": "{changed: false}",
          "kind": "ok",
          "note": "Already in the desired state: nothing done.",
          "vars": {
            "web2": "ok"
          }
        }
      ]
    },
    {
      "name": "Unreachable host",
      "steps": [
        {
          "from": "ctl",
          "to": "d1",
          "label": "SSH connect",
          "note": "SSH connect"
        },
        {
          "at": "d1",
          "label": "UNREACHABLE",
          "kind": "err",
          "note": "SSH fails (security group, key, host down).",
          "vars": {
            "db1": "UNREACHABLE"
          }
        },
        {
          "from": "d1",
          "to": "res",
          "label": "removed from rest of play",
          "kind": "warn",
          "note": "Other hosts continue; the recap shows unreachable=1."
        }
      ]
    }
  ]
};
