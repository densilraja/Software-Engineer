FLOWS["linux/package-management"] = {
  "title": "Installing Java on a new order-service server",
  "nodes": [
    {
      "id": "cli",
      "label": "apt / apk",
      "sub": "package mgr",
      "icon": "📦",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "repo",
      "label": "Repo Index",
      "sub": "signed GPG",
      "icon": "🌍",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "bin",
      "label": "/usr/bin",
      "sub": "installed",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Install",
      "steps": [
        {
          "from": "cli",
          "to": "repo",
          "label": "apt update, apt install openjdk-21-jre",
          "note": "apt downloads signed package lists and works out dependencies.",
          "vars": {
            "Java": "missing"
          }
        },
        {
          "from": "repo",
          "to": "bin",
          "label": "verify and unpack",
          "note": "Checksums are verified and the JRE is installed. java -version shows 21.",
          "kind": "ok",
          "vars": {
            "Java": "21"
          }
        }
      ]
    }
  ]
};
