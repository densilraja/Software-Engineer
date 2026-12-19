FLOWS["maven/profiles-properties"] = {
  "title": "Profiles change the build; properties and filtering inject values",
  "nodes": [
    {
      "id": "cmd",
      "label": "./mvnw -Pci verify",
      "icon": "⌨️",
      "w": 180,
      "x": 120,
      "y": 250
    },
    {
      "id": "props",
      "label": "<properties>",
      "sub": "java.version=21",
      "icon": "🔤",
      "x": 400,
      "y": 90
    },
    {
      "id": "prof",
      "label": "profile ci",
      "sub": "+ jacoco, + enforcer",
      "icon": "🎛️",
      "w": 170,
      "x": 400,
      "y": 250
    },
    {
      "id": "settings",
      "label": "settings.xml",
      "sub": "mirror, credentials",
      "icon": "🔐",
      "x": 400,
      "y": 420
    },
    {
      "id": "res",
      "label": "resources",
      "sub": "app.version=${project.version}",
      "icon": "📄",
      "w": 220,
      "x": 780,
      "y": 160
    },
    {
      "id": "build",
      "label": "Build",
      "sub": "CI variant",
      "icon": "📦",
      "x": 780,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Activate",
      "steps": [
        {
          "from": "cmd",
          "to": "prof",
          "label": "-Pci (or env.CI exists)",
          "note": "Profiles turn on extra build configuration.",
          "vars": {
            "Profile": "ci"
          }
        },
        {
          "from": "props",
          "to": "res",
          "label": "filter ${project.version}",
          "note": "Resource filtering writes build values into files.",
          "vars": {
            "version.txt": "1.5.0"
          }
        },
        {
          "from": "settings",
          "to": "build",
          "label": "mirror + server credentials",
          "note": "Machine-level settings stay out of the POM.",
          "vars": {
            "Mirror": "company Nexus"
          }
        },
        {
          "from": "prof",
          "to": "build",
          "label": "coverage + rules enforced",
          "kind": "ok",
          "note": "Same code, different build behaviour.",
          "vars": {
            "Coverage_rule": "80% enforced"
          }
        }
      ]
    }
  ]
};
