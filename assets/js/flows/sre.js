FLOWS["sre"] = {
  "title": "The SRE reliability loop",
  "nodes": [
    {
      "id": "al",
      "label": "SLO Alert",
      "sub": "budget burning",
      "icon": "🚨",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "ir",
      "label": "Incident",
      "sub": "IC + runbook",
      "icon": "🧑‍💻",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "pm",
      "label": "Postmortem",
      "sub": "5 Whys",
      "icon": "📝",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "fx",
      "label": "Guardrail",
      "sub": "test / alert",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Respond & improve",
      "steps": [
        {
          "from": "al",
          "to": "ir",
          "label": "Sev1 paged",
          "kind": "err",
          "note": "Checkout 5xx rate crosses burn-rate threshold.",
          "vars": {
            "Sev": "Sev1",
            "Status": "Investigating"
          }
        },
        {
          "at": "ir",
          "label": "mitigate (rollback)",
          "kind": "ok",
          "note": "IC coordinates rollback in 6 minutes; orders recover.",
          "vars": {
            "MTTR": "6 min",
            "Status": "Resolved"
          }
        },
        {
          "from": "ir",
          "to": "pm",
          "label": "blameless review",
          "note": "Team traces root cause with 5 Whys without blaming anyone.",
          "vars": {
            "Blame": "None"
          }
        },
        {
          "from": "pm",
          "to": "fx",
          "label": "add CI guardrail",
          "kind": "ok",
          "note": "Adds automated check so this failure class can't repeat.",
          "vars": {
            "Action": "Automated"
          }
        }
      ]
    }
  ]
};
