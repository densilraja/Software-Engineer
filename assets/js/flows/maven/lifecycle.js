FLOWS["maven/lifecycle"] = {
  "title": "mvn install runs every phase up to install, each phase runs its bound goals",
  "nodes": [
    {
      "id": "validate",
      "label": "validate",
      "icon": "✔️",
      "x": 90,
      "y": 120,
      "w": 120
    },
    {
      "id": "compile",
      "label": "compile",
      "sub": "compiler:compile",
      "icon": "⚙️",
      "x": 260,
      "y": 120,
      "w": 150
    },
    {
      "id": "test",
      "label": "test",
      "sub": "surefire:test",
      "icon": "🧪",
      "x": 440,
      "y": 120,
      "w": 140
    },
    {
      "id": "package",
      "label": "package",
      "sub": "jar:jar",
      "icon": "📦",
      "x": 620,
      "y": 120,
      "w": 140
    },
    {
      "id": "verify",
      "label": "verify",
      "sub": "failsafe, jacoco",
      "icon": "🔍",
      "x": 800,
      "y": 120,
      "w": 150
    },
    {
      "id": "install",
      "label": "install",
      "sub": "→ ~/.m2",
      "icon": "🗄️",
      "x": 800,
      "y": 330,
      "w": 140
    },
    {
      "id": "deploy",
      "label": "deploy",
      "sub": "→ Nexus",
      "icon": "☁️",
      "x": 560,
      "y": 330,
      "w": 140
    },
    {
      "id": "cmd",
      "label": "mvn install",
      "icon": "⌨️",
      "x": 120,
      "y": 400,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "mvn install",
      "steps": [
        {
          "from": "cmd",
          "to": "validate",
          "label": "start of default lifecycle",
          "note": "Asking for a phase runs all earlier phases.",
          "vars": {
            "Phase": "validate"
          }
        },
        {
          "from": "validate",
          "to": "compile",
          "label": "compile",
          "note": "Compile phase → compiler:compile goal.",
          "vars": {
            "Phase": "compile"
          }
        },
        {
          "from": "compile",
          "to": "test",
          "label": "test",
          "note": "Test phase → surefire:test.",
          "vars": {
            "Phase": "test (214 passed)"
          }
        },
        {
          "from": "test",
          "to": "package",
          "label": "package",
          "note": "Package → jar:jar (+ spring-boot:repackage).",
          "vars": {
            "Phase": "package (jar built)"
          }
        },
        {
          "from": "package",
          "to": "verify",
          "label": "verify",
          "note": "Verify → failsafe:verify, jacoco:check.",
          "vars": {
            "Phase": "verify (coverage 82%)"
          }
        },
        {
          "from": "verify",
          "to": "install",
          "label": "copy to local repo",
          "kind": "ok",
          "note": "Install stops here; deploy is not run.",
          "vars": {
            "Phase": "install (in ~/.m2)"
          }
        },
        {
          "at": "deploy",
          "label": "only with mvn deploy",
          "kind": "warn",
          "note": "Deploy would upload to the remote repository.",
          "vars": {
            "Deploy": "not run"
          }
        }
      ]
    }
  ]
};
