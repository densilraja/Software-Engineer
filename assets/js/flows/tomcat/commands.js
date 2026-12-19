FLOWS["tomcat/commands"] = {
  "title": "Daily operations",
  "nodes": [
    {
      "id": "ops",
      "label": "You",
      "sub": "terminal",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "svc",
      "label": "systemd",
      "sub": "tomcat.service",
      "icon": "⚙️",
      "x": 360,
      "y": 120
    },
    {
      "id": "web",
      "label": "webapps/",
      "sub": "WARs",
      "icon": "📦",
      "x": 360,
      "y": 400
    },
    {
      "id": "tc",
      "label": "Tomcat",
      "sub": ":8080",
      "icon": "🐱",
      "x": 600,
      "y": 260
    },
    {
      "id": "log",
      "label": "catalina.out",
      "sub": "logs",
      "icon": "📜",
      "x": 840,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Restart and check",
      "steps": [
        {
          "from": "ops",
          "to": "svc",
          "label": "systemctl restart",
          "note": "systemd stops and starts Tomcat cleanly.",
          "vars": {
            "Tomcat": "restarted"
          }
        },
        {
          "from": "ops",
          "to": "web",
          "label": "cp app.war",
          "note": "Auto deploy picks up the new WAR.",
          "vars": {
            "Copied": "shop.war"
          }
        },
        {
          "from": "web",
          "to": "tc",
          "label": "deploy",
          "note": "Tomcat unpacks and starts the app.",
          "vars": {
            "App": "/shop started"
          }
        },
        {
          "from": "tc",
          "to": "log",
          "label": "tail -f",
          "note": "Read the log to confirm the app started without SEVERE lines.",
          "kind": "ok",
          "code": "sudo systemctl restart tomcat\ntail -f /opt/tomcat/logs/catalina.out",
          "lang": "bash",
          "vars": {
            "SEVERE_lines": "0"
          }
        }
      ]
    }
  ]
};
