FLOWS["devops-setup/maven"] = {
  "title": "Install Maven",
  "nodes": [
    {
      "id": "jdk",
      "label": "JDK 21",
      "sub": "apt",
      "icon": "☕",
      "x": 140,
      "y": 260
    },
    {
      "id": "tar",
      "label": "Tarball",
      "sub": "/opt",
      "icon": "📦",
      "x": 360,
      "y": 260
    },
    {
      "id": "link",
      "label": "/opt/maven",
      "sub": "symlink",
      "icon": "🔗",
      "x": 580,
      "y": 260
    },
    {
      "id": "path",
      "label": "profile.d",
      "sub": "PATH",
      "icon": "🛣️",
      "x": 800,
      "y": 260
    },
    {
      "id": "mvn",
      "label": "mvn -v",
      "sub": "works",
      "icon": "✅",
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Set up",
      "steps": [
        {
          "from": "jdk",
          "to": "tar",
          "label": "download + unpack",
          "note": "Maven needs a JDK, then unpack the release.",
          "vars": {
            "Unpacked": "yes"
          }
        },
        {
          "from": "tar",
          "to": "link",
          "label": "ln -sfn",
          "note": "A stable path that survives upgrades.",
          "vars": {
            "Path": "/opt/maven"
          }
        },
        {
          "from": "link",
          "to": "path",
          "label": "export PATH",
          "note": "Every login shell sees mvn.",
          "vars": {
            "PATH": "has mvn"
          }
        },
        {
          "from": "path",
          "to": "mvn",
          "label": "check",
          "note": "mvn -v shows the Maven and Java versions.",
          "kind": "ok",
          "code": "sudo ln -sfn /opt/apache-maven-$VER /opt/maven\nmvn -v",
          "lang": "bash",
          "vars": {
            "mvn_-v": "ok"
          }
        }
      ]
    }
  ]
};
