FLOWS["devops-setup/mysql"] = {
  "title": "App to remote MySQL",
  "nodes": [
    {
      "id": "app",
      "label": "App server",
      "sub": "10.0.1.5",
      "icon": "🍃",
      "x": 140,
      "y": 260
    },
    {
      "id": "sg",
      "label": "SG / ufw",
      "sub": "3306 from app",
      "icon": "🧱",
      "x": 380,
      "y": 260
    },
    {
      "id": "bind",
      "label": "bind-address",
      "sub": "0.0.0.0",
      "icon": "🔌",
      "x": 620,
      "y": 260
    },
    {
      "id": "users",
      "label": "mysql.user",
      "sub": "app@10.0.1.%",
      "icon": "👤",
      "x": 860,
      "y": 260
    },
    {
      "id": "db",
      "label": "appdb",
      "sub": "data",
      "icon": "🗄️",
      "x": 860,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Connect",
      "steps": [
        {
          "from": "app",
          "to": "sg",
          "label": "TCP 3306",
          "note": "The firewall allows the app subnet only.",
          "kind": "ok",
          "vars": {
            "Port_3306": "app subnet only"
          }
        },
        {
          "from": "sg",
          "to": "bind",
          "label": "listening?",
          "note": "MySQL now listens on all interfaces, not just 127.0.0.1.",
          "vars": {
            "Listening": "0.0.0.0"
          }
        },
        {
          "from": "bind",
          "to": "users",
          "label": "user + host check",
          "note": "The login matches the app user from that subnet.",
          "kind": "ok",
          "vars": {
            "User": "appuser@10.0.1.%"
          }
        },
        {
          "from": "users",
          "to": "db",
          "label": "GRANT",
          "note": "The user has rights on appdb only.",
          "code": "mysql -h 10.0.2.10 -u app -p appdb",
          "lang": "bash",
          "vars": {
            "Rights": "appdb only"
          }
        }
      ]
    }
  ]
};
