FLOWS["prometheus/commands"] = {
  "title": "promtool in CI, API queries, reload, and silencing with amtool",
  "nodes": [
    {
      "id": "ci",
      "label": "CI pipeline",
      "icon": "⚙️",
      "x": 110,
      "y": 100
    },
    {
      "id": "tool",
      "label": "promtool",
      "sub": "check / test rules",
      "icon": "🧰",
      "x": 400,
      "y": 100
    },
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": ":9090",
      "icon": "🔥",
      "x": 400,
      "y": 300
    },
    {
      "id": "you",
      "label": "curl / jq",
      "icon": "⌨️",
      "x": 110,
      "y": 300
    },
    {
      "id": "am",
      "label": "Alertmanager",
      "sub": "amtool silence",
      "icon": "🚨",
      "x": 760,
      "y": 300
    },
    {
      "id": "ok",
      "label": "Config deployed",
      "icon": "✅",
      "x": 760,
      "y": 100
    }
  ],
  "scenarios": [
    {
      "name": "Workflow",
      "steps": [
        {
          "from": "ci",
          "to": "tool",
          "label": "check config + test rules",
          "note": "Fail the PR if rules are broken."
        },
        {
          "from": "tool",
          "to": "ok",
          "label": "pass",
          "kind": "ok",
          "note": "Pass"
        },
        {
          "from": "you",
          "to": "prom",
          "label": "POST /-/reload",
          "note": "Load the new rules without restarting."
        },
        {
          "from": "you",
          "to": "prom",
          "label": "GET /api/v1/query?query=up",
          "kind": "ok",
          "note": "Query from scripts with jq."
        },
        {
          "from": "you",
          "to": "am",
          "label": "amtool silence add … --duration=2h",
          "kind": "warn",
          "note": "Mute an alert during a planned deploy."
        }
      ]
    }
  ]
};
