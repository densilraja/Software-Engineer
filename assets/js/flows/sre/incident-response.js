FLOWS["sre/incident-response"] = {
  "title": "Calm Sev1 incident workflow",
  "nodes": [
    {
      "id": "pg",
      "label": "PagerDuty",
      "sub": "Sev1 alert",
      "icon": "🔔",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "ic",
      "label": "Incident Cmdr",
      "sub": "coordinates",
      "icon": "🧭",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "op",
      "label": "Responder",
      "sub": "rollback v2.4",
      "icon": "🧑‍💻",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "st",
      "label": "Status Page",
      "sub": "user updates",
      "icon": "📢",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Mitigate fast",
      "steps": [
        {
          "from": "pg",
          "to": "ic",
          "label": "page + runbook",
          "kind": "err",
          "note": "Sev1 fires: checkout errors > 5%.",
          "vars": {
            "Sev": "Sev1",
            "Errors": "12%"
          }
        },
        {
          "from": "ic",
          "to": [
            "op",
            "st"
          ],
          "label": "assign roles",
          "note": "IC tells responder to rollback and comms to post status update.",
          "vars": {
            "Action": "Rollback"
          }
        },
        {
          "at": "op",
          "label": "rollout undo",
          "kind": "ok",
          "note": "Previous healthy version restored in 4 minutes.",
          "vars": {
            "Errors": "0%",
            "MTTR": "4m"
          }
        }
      ]
    }
  ]
};
