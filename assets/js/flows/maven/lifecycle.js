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
          "note": "Asking for a phase runs all earlier phases."
        },
        {
          "from": "validate",
          "to": "compile",
          "label": "",
          "note": "Compile phase → compiler:compile goal."
        },
        {
          "from": "compile",
          "to": "test",
          "label": "",
          "note": "Test phase → surefire:test."
        },
        {
          "from": "test",
          "to": "package",
          "label": "",
          "note": "Package → jar:jar (+ spring-boot:repackage)."
        },
        {
          "from": "package",
          "to": "verify",
          "label": "",
          "note": "Verify → failsafe:verify, jacoco:check."
        },
        {
          "from": "verify",
          "to": "install",
          "label": "copy to local repo",
          "kind": "ok",
          "note": "Install stops here; deploy is not run."
        },
        {
          "at": "deploy",
          "label": "only with mvn deploy",
          "kind": "warn",
          "note": "Deploy would upload to the remote repository."
        }
      ]
    }
  ]
};
