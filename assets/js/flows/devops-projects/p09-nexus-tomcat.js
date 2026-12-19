FLOWS["devops-projects/p09-nexus-tomcat"] = {
  "title": "Build once, deploy many",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "mvn deploy",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "nx",
      "label": "Nexus",
      "sub": "maven-releases",
      "icon": "📦",
      "x": 420,
      "y": 260
    },
    {
      "id": "dev",
      "label": "Tomcat dev",
      "sub": "1.0.18",
      "icon": "🐱",
      "x": 720,
      "y": 120
    },
    {
      "id": "prod",
      "label": "Tomcat prod",
      "sub": "1.0.18",
      "icon": "🐱",
      "x": 720,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Promote the same artifact",
      "steps": [
        {
          "from": "jk",
          "to": "nx",
          "label": "upload 1.0.18",
          "note": "The tested WAR is stored with its version."
        },
        {
          "from": "nx",
          "to": "dev",
          "label": "download + deploy",
          "note": "Dev gets that exact file.",
          "kind": "ok"
        },
        {
          "from": "nx",
          "to": "prod",
          "label": "same file later",
          "note": "After sign off, prod gets the identical WAR.",
          "kind": "ok",
          "code": "curl -sf -u $NU:$NP -o app.war http://nexus:8081/repository/maven-releases/com/example/webapp/1.0.18/webapp-1.0.18.war",
          "lang": "bash"
        }
      ]
    }
  ]
};
