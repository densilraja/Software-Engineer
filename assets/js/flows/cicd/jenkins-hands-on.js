FLOWS["cicd/jenkins-hands-on"] = {
  "title": "A Freestyle job run",
  "nodes": [
    {
      "id": "gh",
      "label": "GitHub",
      "sub": "push",
      "icon": "🐙",
      "x": 120,
      "y": 260
    },
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "Freestyle job",
      "icon": "🤵",
      "x": 340,
      "y": 260
    },
    {
      "id": "creds",
      "label": "Credentials",
      "sub": "tomcat-deployer",
      "icon": "🔐",
      "x": 340,
      "y": 440
    },
    {
      "id": "mvn",
      "label": "Maven",
      "sub": "clean package",
      "icon": "🧪",
      "x": 580,
      "y": 120
    },
    {
      "id": "war",
      "label": "app.war",
      "sub": "archived",
      "icon": "📦",
      "x": 580,
      "y": 400
    },
    {
      "id": "tc",
      "label": "Tomcat",
      "sub": "/manager",
      "icon": "🐱",
      "x": 840,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Push to deploy",
      "steps": [
        {
          "from": "gh",
          "to": "jk",
          "label": "webhook",
          "note": "The push triggers the job."
        },
        {
          "from": "jk",
          "to": "mvn",
          "label": "build step",
          "note": "Maven compiles, tests and packages."
        },
        {
          "from": "mvn",
          "to": "war",
          "label": "archive",
          "note": "The WAR is kept as a build artifact.",
          "vars": {
            "Artifact": "app.war"
          }
        },
        {
          "from": "creds",
          "to": "jk",
          "label": "inject",
          "note": "The deploy step reads the manager user from credentials."
        },
        {
          "from": "war",
          "to": "tc",
          "label": "deploy plugin",
          "note": "The WAR is deployed to /app.",
          "kind": "ok",
          "code": "mvn -B clean package\ncurl -sf -u $U:$P -T target/app.war \"http://tomcat-ip:8080/manager/text/deploy?path=/app&update=true\"",
          "lang": "bash",
          "vars": {
            "Live": "/app"
          }
        }
      ]
    }
  ]
};
