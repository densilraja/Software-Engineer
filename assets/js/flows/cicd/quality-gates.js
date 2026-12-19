FLOWS["cicd/quality-gates"] = {
  "title": "A change passing tests but blocked by a vulnerable dependency",
  "nodes": [
    {
      "id": "pr",
      "label": "Pull request",
      "sub": "bumps a library",
      "icon": "🔀",
      "w": 160,
      "x": 100,
      "y": 250
    },
    {
      "id": "tests",
      "label": "Tests gate",
      "sub": "JUnit",
      "icon": "🧪",
      "x": 330,
      "y": 80
    },
    {
      "id": "sonar",
      "label": "Sonar gate",
      "sub": "new code ≥ 80%",
      "icon": "📏",
      "w": 160,
      "x": 330,
      "y": 250
    },
    {
      "id": "sca",
      "label": "SCA gate",
      "sub": "Dependabot / Snyk",
      "icon": "🔎",
      "w": 170,
      "x": 330,
      "y": 420
    },
    {
      "id": "trivy",
      "label": "Image scan",
      "sub": "Trivy",
      "icon": "🐳",
      "x": 640,
      "y": 250
    },
    {
      "id": "merge",
      "label": "Merge allowed",
      "sub": "",
      "icon": "✅",
      "w": 160,
      "x": 880,
      "y": 250
    },
    {
      "id": "dev",
      "label": "Developer",
      "sub": "fix guidance",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 640,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Blocked",
      "steps": [
        {
          "from": "pr",
          "to": "tests",
          "label": "run",
          "kind": "ok",
          "note": "All tests pass."
        },
        {
          "from": "pr",
          "to": "sonar",
          "label": "analyse",
          "kind": "ok",
          "note": "No new bugs; coverage on new code 86%.",
          "vars": {
            "Coverage_new_code": "86%"
          }
        },
        {
          "from": "pr",
          "to": "sca",
          "label": "scan dependencies",
          "note": "Dependency tree checked against vulnerability databases."
        },
        {
          "from": "sca",
          "to": "dev",
          "label": "CRITICAL CVE in transitive lib",
          "kind": "err",
          "note": "The new library version pulls a vulnerable JSON parser.",
          "vars": {
            "Critical_CVEs": "1"
          }
        },
        {
          "from": "dev",
          "to": "pr",
          "label": "override transitive version",
          "note": "Fix guidance shows the patched version.",
          "vars": {
            "Critical_CVEs": "0"
          }
        },
        {
          "from": "pr",
          "to": "trivy",
          "label": "image scan",
          "kind": "ok",
          "note": "Base image and layers clean."
        },
        {
          "from": "trivy",
          "to": "merge",
          "label": "all gates green",
          "kind": "ok",
          "note": "Only now can the PR merge.",
          "vars": {
            "Merge": "allowed"
          }
        }
      ]
    }
  ]
};
