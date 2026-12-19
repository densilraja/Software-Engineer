FLOWS["devops-projects/p01-jenkins-tomcat"] = {
  "title": "Push to live",
  "nodes": [
    {
      "id": "dev",
      "label": "Developer",
      "sub": "git push",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260
    },
    {
      "id": "gh",
      "label": "GitHub",
      "sub": "webhook",
      "icon": "🐙",
      "x": 320,
      "y": 260
    },
    {
      "id": "jk",
      "label": "Jenkins EC2",
      "sub": "job",
      "icon": "🤵",
      "x": 520,
      "y": 260
    },
    {
      "id": "mvn",
      "label": "Maven",
      "sub": "clean package",
      "icon": "🧪",
      "x": 520,
      "y": 440
    },
    {
      "id": "tc",
      "label": "Tomcat EC2",
      "sub": "/app",
      "icon": "🐱",
      "x": 760,
      "y": 260
    },
    {
      "id": "user",
      "label": "User",
      "sub": "browser",
      "icon": "🧑",
      "x": 900,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Change goes live",
      "steps": [
        {
          "from": "dev",
          "to": "gh",
          "label": "push",
          "note": "New commit on main."
        },
        {
          "from": "gh",
          "to": "jk",
          "label": "POST /github-webhook/",
          "note": "GitHub notifies Jenkins."
        },
        {
          "from": "jk",
          "to": "mvn",
          "label": "build",
          "note": "Maven compiles, tests and packages app.war."
        },
        {
          "from": "jk",
          "to": "tc",
          "label": "deploy WAR",
          "note": "The plugin uploads to the manager with the deployer user.",
          "kind": "ok"
        },
        {
          "from": "user",
          "to": "tc",
          "label": "GET /app/",
          "note": "The change is live.",
          "kind": "ok",
          "code": "git push\ncurl -s http://tomcat-ip:8080/app/",
          "lang": "bash"
        }
      ]
    }
  ]
};
