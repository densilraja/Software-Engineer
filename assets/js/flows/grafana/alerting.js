FLOWS["grafana/alerting"] = {
  "title": "Grafana alert rule → notification policy → contact point",
  "nodes": [
    {
      "id": "ds",
      "label": "Data source",
      "sub": "Prometheus / Loki / SQL",
      "icon": "🗄️",
      "w": 190,
      "x": 120,
      "y": 110
    },
    {
      "id": "rule",
      "label": "Alert rule",
      "sub": "query → reduce → threshold",
      "icon": "📏",
      "w": 210,
      "x": 120,
      "y": 300
    },
    {
      "id": "state",
      "label": "Pending 5m",
      "sub": "→ Firing",
      "icon": "⏳",
      "x": 430,
      "y": 300
    },
    {
      "id": "policy",
      "label": "Notification policy",
      "sub": "team=orders?",
      "icon": "🌳",
      "w": 180,
      "x": 680,
      "y": 300
    },
    {
      "id": "slack",
      "label": "Slack contact point",
      "icon": "💬",
      "w": 180,
      "x": 880,
      "y": 130
    },
    {
      "id": "pd",
      "label": "PagerDuty",
      "sub": "severity=critical",
      "icon": "📟",
      "x": 880,
      "y": 460,
      "w": 160
    },
    {
      "id": "mute",
      "label": "Mute timing",
      "sub": "weekends (non-critical)",
      "icon": "🔕",
      "w": 190,
      "x": 430,
      "y": 470
    }
  ],
  "scenarios": [
    {
      "name": "Fire",
      "steps": [
        {
          "from": "rule",
          "to": "ds",
          "label": "evaluate every 1m",
          "note": "Any data source can back a Grafana alert.",
          "vars": {
            "Rule": "checkout errors > 5%"
          }
        },
        {
          "from": "rule",
          "to": "state",
          "label": "5.4% > 5%",
          "kind": "warn",
          "note": "Condition true → Pending.",
          "vars": {
            "Errors": "5.4%",
            "State": "Pending"
          }
        },
        {
          "from": "state",
          "to": "policy",
          "label": "Firing with labels",
          "note": "After the pending period the alert fires with its labels.",
          "vars": {
            "State": "Firing"
          }
        },
        {
          "from": "policy",
          "to": "pd",
          "label": "severity=critical → page",
          "kind": "ok",
          "note": "Policies route by labels.",
          "vars": {
            "Paged": "payments on-call"
          }
        },
        {
          "from": "policy",
          "to": "slack",
          "label": "also notify team channel",
          "kind": "ok",
          "note": "Continue-matching sends to several contact points.",
          "vars": {
            "Slack": "#payments"
          }
        },
        {
          "from": "mute",
          "to": "policy",
          "label": "suppress warnings on weekends",
          "note": "Mute timings and silences reduce noise.",
          "vars": {
            "Weekend_warnings": "muted"
          }
        }
      ]
    }
  ]
};
