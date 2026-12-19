FLOWS["devops-setup/sonarqube"] = {
  "title": "Server start",
  "nodes": [
    {
      "id": "sys",
      "label": "sysctl",
      "sub": "max_map_count",
      "icon": "🧮",
      "x": 140,
      "y": 260
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "sonarqube DB",
      "icon": "🐘",
      "x": 380,
      "y": 100
    },
    {
      "id": "sq",
      "label": "SonarQube",
      "sub": ":9000",
      "icon": "🔍",
      "x": 380,
      "y": 400
    },
    {
      "id": "es",
      "label": "Elasticsearch",
      "sub": "embedded",
      "icon": "🔎",
      "x": 640,
      "y": 400
    },
    {
      "id": "ui",
      "label": "Web UI",
      "sub": "admin",
      "icon": "🌐",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Boot",
      "steps": [
        {
          "from": "sys",
          "to": "es",
          "label": "limits ok",
          "note": "Without these kernel limits ES exits at once.",
          "kind": "warn",
          "vars": {
            "Kernel_limits": "ok"
          }
        },
        {
          "from": "sq",
          "to": "pg",
          "label": "connect",
          "note": "The web process uses PostgreSQL for projects and settings.",
          "vars": {
            "DB": "PostgreSQL connected"
          }
        },
        {
          "from": "sq",
          "to": "es",
          "label": "start search",
          "note": "The compute and search processes start.",
          "vars": {
            "Search": "started"
          }
        },
        {
          "from": "sq",
          "to": "ui",
          "label": "ready",
          "note": "Status turns UP and the login page loads.",
          "kind": "ok",
          "code": "curl -s localhost:9000/api/system/status",
          "lang": "bash",
          "vars": {
            "Status": "UP"
          }
        }
      ]
    }
  ]
};
