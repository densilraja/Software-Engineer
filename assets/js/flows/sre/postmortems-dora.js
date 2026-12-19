FLOWS["sre/postmortems-dora"] = {
  "title": "5 Whys postmortem turning an outage into guardrails",
  "nodes": [
    {
      "id": "out",
      "label": "Outage",
      "sub": "12m downtime",
      "icon": "🚨",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "why",
      "label": "5 Whys",
      "sub": "root cause",
      "icon": "🔍",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "act",
      "label": "Action Items",
      "sub": "CI + alert",
      "icon": "🛠️",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "dr",
      "label": "DORA",
      "sub": "lower MTTR/CFR",
      "icon": "📈",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Learn & harden",
      "steps": [
        {
          "from": "out",
          "to": "why",
          "label": "timeline",
          "note": "Team reconstructs exact timestamps without blame.",
          "vars": {
            "Blame": "0"
          }
        },
        {
          "from": "why",
          "to": "act",
          "label": "3 tickets",
          "note": "Root cause: missing lock timeout on migration -> add automated check.",
          "vars": {
            "Actions": "3"
          }
        },
        {
          "from": "act",
          "to": "dr",
          "label": "ship fixes",
          "kind": "ok",
          "note": "Next quarter's Change Failure Rate drops below 5%.",
          "vars": {
            "CFR": "4%"
          }
        }
      ]
    }
  ]
};
