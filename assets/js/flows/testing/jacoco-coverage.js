FLOWS["testing/jacoco-coverage"] = {
  "title": "JaCoCo instrumentation & report",
  "nodes": [
    {
      "id": "ag",
      "label": "JaCoCo Agent",
      "sub": "bytecode probes",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "mvn",
      "label": "mvn test",
      "sub": "runs JUnit",
      "icon": "🧪",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "ex",
      "label": "jacoco.exec",
      "sub": "raw counters",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "rep",
      "label": "HTML / Check",
      "sub": "pass or fail CI",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Measure coverage",
      "steps": [
        {
          "from": "ag",
          "to": "mvn",
          "label": "attach agent",
          "note": "Prepare-agent inserts lightweight probes into loaded classes.",
          "vars": {
            "Probes": "added to classes"
          }
        },
        {
          "from": "mvn",
          "to": "ex",
          "label": "write probes",
          "note": "Every executed line/branch is dumped to jacoco.exec.",
          "vars": {
            "Lines_run": "1,640 of 2,000"
          }
        },
        {
          "from": "ex",
          "to": "rep",
          "label": "82% >= 80%",
          "kind": "ok",
          "note": "HTML report is generated and threshold check passes.",
          "vars": {
            "Coverage": "82% (gate 80%)"
          }
        }
      ]
    }
  ]
};
