FLOWS["devops-setup/jenkins"] = {
  "title": "First start",
  "nodes": [
    {
      "id": "java",
      "label": "Java 21",
      "sub": "JRE",
      "icon": "☕",
      "x": 140,
      "y": 260
    },
    {
      "id": "repo",
      "label": "Jenkins repo",
      "sub": "stable + key",
      "icon": "🔑",
      "x": 360,
      "y": 260
    },
    {
      "id": "svc",
      "label": "jenkins.service",
      "sub": ":8080",
      "icon": "🤵",
      "x": 580,
      "y": 260
    },
    {
      "id": "pw",
      "label": "initialAdminPassword",
      "sub": "unlock",
      "icon": "🗝️",
      "x": 800,
      "y": 120
    },
    {
      "id": "ui",
      "label": "Setup wizard",
      "sub": "plugins + admin",
      "icon": "🧩",
      "x": 800,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Install and unlock",
      "steps": [
        {
          "from": "java",
          "to": "repo",
          "label": "prerequisites",
          "note": "Java first, then trust the Jenkins repo.",
          "vars": {
            "Java": "21"
          }
        },
        {
          "from": "repo",
          "to": "svc",
          "label": "apt install jenkins",
          "note": "The service starts on 8080.",
          "vars": {
            "Jenkins": ":8080"
          }
        },
        {
          "from": "svc",
          "to": "pw",
          "label": "read secret",
          "note": "The first password is in /var/lib/jenkins/secrets.",
          "vars": {
            "Password": "read"
          }
        },
        {
          "from": "pw",
          "to": "ui",
          "label": "unlock",
          "note": "Install suggested plugins and create the admin user.",
          "kind": "ok",
          "code": "sudo cat /var/lib/jenkins/secrets/initialAdminPassword",
          "lang": "bash",
          "vars": {
            "Admin": "created"
          }
        }
      ]
    }
  ]
};
