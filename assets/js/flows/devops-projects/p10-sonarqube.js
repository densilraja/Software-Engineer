FLOWS["devops-projects/p10-sonarqube"] = {
  "title": "Gate before deploy",
  "nodes": [
    {
      "id": "jk",
      "label": "Jenkins",
      "sub": "build + test",
      "icon": "🤵",
      "x": 140,
      "y": 260
    },
    {
      "id": "sq",
      "label": "SonarQube",
      "sub": "analysis",
      "icon": "🔍",
      "x": 400,
      "y": 260
    },
    {
      "id": "pg",
      "label": "PostgreSQL",
      "sub": "results",
      "icon": "🐘",
      "x": 400,
      "y": 440
    },
    {
      "id": "gate",
      "label": "Quality gate",
      "sub": "fail",
      "icon": "🚦",
      "x": 660,
      "y": 260
    },
    {
      "id": "dep",
      "label": "Deploy",
      "sub": "skipped",
      "icon": "⏭️",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "A bad change",
      "steps": [
        {
          "from": "jk",
          "to": "sq",
          "label": "sonar:sonar",
          "note": "The analysis report is uploaded."
        },
        {
          "from": "sq",
          "to": "pg",
          "label": "store",
          "note": "Results are saved."
        },
        {
          "from": "sq",
          "to": "gate",
          "label": "evaluate",
          "note": "New code has a bug and 40 percent coverage.",
          "kind": "err"
        },
        {
          "from": "gate",
          "to": "dep",
          "label": "abortPipeline",
          "note": "The pipeline stops before deploy.",
          "kind": "warn",
          "code": "timeout(time: 10, unit: 'MINUTES') { waitForQualityGate abortPipeline: true }",
          "lang": "groovy"
        }
      ]
    }
  ]
};
