FLOWS["cicd/blue-green"] = {
  "title": "Deploy to green, switch, and switch back",
  "nodes": [
    {
      "id": "users",
      "label": "Users",
      "sub": "100% traffic",
      "icon": "👥",
      "x": 100,
      "y": 250
    },
    {
      "id": "router",
      "label": "Router / ALB",
      "sub": "points to blue",
      "icon": "🔀",
      "w": 160,
      "x": 340,
      "y": 250
    },
    {
      "id": "blue",
      "label": "Blue env",
      "sub": "v1 (live)",
      "icon": "🟦",
      "w": 160,
      "x": 640,
      "y": 100
    },
    {
      "id": "green",
      "label": "Green env",
      "sub": "v2 (idle)",
      "icon": "🟩",
      "w": 160,
      "x": 640,
      "y": 400
    },
    {
      "id": "ci",
      "label": "Pipeline",
      "sub": "deploy + smoke tests",
      "icon": "🔧",
      "w": 180,
      "x": 340,
      "y": 450
    },
    {
      "id": "db",
      "label": "Shared database",
      "sub": "compatible schema",
      "icon": "🗄️",
      "w": 180,
      "x": 890,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Switch",
      "steps": [
        {
          "from": "users",
          "to": "router",
          "label": "requests",
          "note": "Blue serves everyone."
        },
        {
          "from": "router",
          "to": "blue",
          "label": "100%",
          "note": "Green is idle."
        },
        {
          "from": "ci",
          "to": "green",
          "label": "deploy v2",
          "note": "Production-identical environment, no user traffic yet."
        },
        {
          "from": "ci",
          "to": "green",
          "label": "smoke tests on private URL",
          "kind": "ok",
          "note": "Test the real thing before exposure."
        },
        {
          "from": "router",
          "to": "green",
          "label": "switch 100% → green",
          "kind": "ok",
          "note": "One config change; connections drain from blue."
        },
        {
          "from": "green",
          "to": "db",
          "label": "same DB",
          "note": "Both versions must work with the schema."
        }
      ]
    },
    {
      "name": "Rollback",
      "steps": [
        {
          "at": "green",
          "label": "error rate spikes",
          "kind": "err",
          "note": "V2 has a bug in production."
        },
        {
          "from": "router",
          "to": "blue",
          "label": "switch back → blue",
          "kind": "ok",
          "note": "Blue is still running v1: rollback in seconds."
        },
        {
          "at": "green",
          "label": "debug offline",
          "kind": "warn",
          "note": "Fix and redeploy to green later."
        }
      ]
    }
  ]
};
