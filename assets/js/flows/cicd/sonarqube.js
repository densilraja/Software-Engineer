FLOWS["cicd/sonarqube"] = {
  "title": "Build, analyse, gate",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "Sonar stage",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "mvn",
      "label": "mvn sonar:sonar",
      "sub": "report",
      "icon": "🧪",
      "x": 380,
      "y": 120
    },
    {
      "id": "sq",
      "label": "SonarQube",
      "sub": ":9000",
      "icon": "🔍",
      "x": 640,
      "y": 120
    },
    {
      "id": "hook",
      "label": "Webhook",
      "sub": "/sonarqube-webhook/",
      "icon": "🔔",
      "x": 640,
      "y": 400
    },
    {
      "id": "gate",
      "label": "Quality gate",
      "sub": "pass or fail",
      "icon": "🚦",
      "x": 380,
      "y": 400
    },
    {
      "id": "next",
      "label": "Deploy stage",
      "sub": "continues",
      "icon": "🚀",
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Gate check",
      "steps": [
        {
          "from": "jk",
          "to": "mvn",
          "label": "withSonarQubeEnv",
          "note": "Server URL and token are injected."
        },
        {
          "from": "mvn",
          "to": "sq",
          "label": "upload analysis",
          "note": "Results and coverage go to SonarQube.",
          "vars": {
            "Analysis": "uploaded"
          }
        },
        {
          "from": "sq",
          "to": "hook",
          "label": "task done",
          "note": "SonarQube calls Jenkins back."
        },
        {
          "from": "hook",
          "to": "gate",
          "label": "status",
          "note": "waitForQualityGate reads the result."
        },
        {
          "from": "gate",
          "to": "next",
          "label": "passed",
          "note": "The pipeline moves on to deploy.",
          "kind": "ok",
          "code": "withSonarQubeEnv('sonar') { sh 'mvn -B verify sonar:sonar' }\ntimeout(time: 10, unit: 'MINUTES') { waitForQualityGate abortPipeline: true }",
          "lang": "groovy",
          "vars": {
            "Gate": "passed"
          }
        }
      ]
    }
  ]
};
