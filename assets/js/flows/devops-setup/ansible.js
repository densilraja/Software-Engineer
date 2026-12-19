FLOWS["devops-setup/ansible"] = {
  "title": "Control node to workers",
  "nodes": [
    {
      "id": "ctl",
      "label": "Control node",
      "sub": "ansible",
      "icon": "🎛️",
      "x": 160,
      "y": 260
    },
    {
      "id": "key",
      "label": "SSH key",
      "sub": "id_ed25519",
      "icon": "🔑",
      "x": 160,
      "y": 440
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "web, db",
      "icon": "📋",
      "x": 400,
      "y": 100
    },
    {
      "id": "w1",
      "label": "web 10.0.1.11",
      "sub": "worker",
      "icon": "🖥️",
      "x": 700,
      "y": 160
    },
    {
      "id": "w2",
      "label": "db 10.0.2.10",
      "sub": "worker",
      "icon": "🗄️",
      "x": 700,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "First ping",
      "steps": [
        {
          "from": "key",
          "to": "w1",
          "label": "copy public key",
          "note": "The worker now trusts the control node's key.",
          "vars": {
            "worker_1": "trusts key"
          }
        },
        {
          "from": "ctl",
          "to": "inv",
          "label": "read hosts",
          "note": "Ansible reads the groups.",
          "vars": {
            "Hosts": "2"
          }
        },
        {
          "from": "ctl",
          "to": "w1",
          "label": "SSH + python",
          "note": "It connects and runs the ping module.",
          "kind": "ok",
          "vars": {
            "worker_1": "pong"
          }
        },
        {
          "from": "ctl",
          "to": "w2",
          "label": "SSH + python",
          "note": "Same for every host in parallel.",
          "kind": "ok",
          "code": "ansible all -m ping",
          "lang": "bash",
          "vars": {
            "worker_2": "pong"
          }
        }
      ]
    }
  ]
};
