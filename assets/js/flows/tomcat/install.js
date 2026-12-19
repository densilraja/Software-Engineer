FLOWS["tomcat/install"] = {
  "title": "Install steps",
  "nodes": [
    {
      "id": "java",
      "label": "OpenJDK 21",
      "sub": "apt",
      "icon": "☕",
      "x": 120,
      "y": 260
    },
    {
      "id": "user",
      "label": "tomcat user",
      "sub": "no shell",
      "icon": "👤",
      "x": 320,
      "y": 260
    },
    {
      "id": "tar",
      "label": "Tarball",
      "sub": "/opt/tomcat",
      "icon": "📦",
      "x": 520,
      "y": 260
    },
    {
      "id": "unit",
      "label": "systemd unit",
      "sub": "tomcat.service",
      "icon": "⚙️",
      "x": 720,
      "y": 260
    },
    {
      "id": "port",
      "label": ":8080 open",
      "sub": "ufw + SG",
      "icon": "🔓",
      "x": 720,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Fresh server to running Tomcat",
      "steps": [
        {
          "at": "java",
          "label": "install Java",
          "note": "Tomcat is Java code, so the JDK or JRE comes first.",
          "vars": {
            "Java": "21"
          }
        },
        {
          "from": "java",
          "to": "user",
          "label": "create user",
          "note": "A system user with no login shell will own the files.",
          "vars": {
            "User": "tomcat (no login)"
          }
        },
        {
          "from": "user",
          "to": "tar",
          "label": "unpack + chown",
          "note": "The tarball goes to /opt/tomcat and the tomcat user owns it.",
          "vars": {
            "Path": "/opt/tomcat"
          }
        },
        {
          "from": "tar",
          "to": "unit",
          "label": "enable --now",
          "note": "systemd starts it now and on every boot.",
          "kind": "ok",
          "vars": {
            "Service": "running, on boot"
          }
        },
        {
          "from": "unit",
          "to": "port",
          "label": "curl :8080",
          "note": "Open the firewall and check the welcome page answers.",
          "kind": "ok",
          "code": "sudo systemctl enable --now tomcat\ncurl -I http://localhost:8080",
          "lang": "bash",
          "vars": {
            "Port_8080": "welcome page"
          }
        }
      ]
    }
  ]
};
