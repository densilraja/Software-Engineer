FLOWS["prometheus/alerting"] = {
  "title": "Rule pending → firing → Alertmanager groups, inhibits and routes",
  "nodes": [
    {
      "id": "prom",
      "label": "Prometheus",
      "sub": "rule: 5xx > 5% for 5m",
      "icon": "🔥",
      "w": 190,
      "x": 130,
      "y": 250
    },
    {
      "id": "pend",
      "label": "Pending",
      "sub": "waiting 5m",
      "icon": "⏳",
      "x": 130,
      "y": 430
    },
    {
      "id": "am",
      "label": "Alertmanager",
      "sub": "group_by service",
      "icon": "🚨",
      "w": 170,
      "x": 460,
      "y": 250
    },
    {
      "id": "silence",
      "label": "Silence",
      "sub": "maintenance window",
      "icon": "🔕",
      "x": 460,
      "y": 440
    },
    {
      "id": "page",
      "label": "PagerDuty",
      "sub": "severity=page",
      "icon": "📟",
      "x": 820,
      "y": 120
    },
    {
      "id": "slack",
      "label": "Slack #alerts",
      "sub": "warnings",
      "icon": "💬",
      "x": 820,
      "y": 300
    },
    {
      "id": "inh",
      "label": "Inhibited",
      "sub": "ClusterDown firing",
      "icon": "🧯",
      "x": 820,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Page",
      "steps": [
        {
          "from": "prom",
          "to": "pend",
          "label": "condition true",
          "kind": "warn",
          "note": "The alert is pending until it has held for 5 minutes.",
          "vars": {
            "Alert": "pending (checkout errors 7%)"
          }
        },
        {
          "from": "pend",
          "to": "prom",
          "label": "still true after 5m → firing",
          "note": "Brief spikes never page anyone.",
          "vars": {
            "Alert": "firing after 5m"
          }
        },
        {
          "from": "prom",
          "to": "am",
          "label": "send 12 alerts (one per pod)",
          "note": "Send 12 alerts (one per pod)",
          "vars": {
            "Alerts_received": "12"
          }
        },
        {
          "at": "am",
          "label": "group into 1 notification",
          "note": "Grouped by alertname + service, after group_wait 30s.",
          "vars": {
            "Notifications": "1"
          }
        },
        {
          "from": "am",
          "to": "page",
          "label": "route severity=page",
          "kind": "ok",
          "note": "On-call gets one page with runbook and dashboard links.",
          "vars": {
            "Paged": "on-call engineer"
          }
        }
      ]
    },
    {
      "name": "Inhibit & silence",
      "steps": [
        {
          "from": "am",
          "to": "inh",
          "label": "warnings suppressed",
          "kind": "warn",
          "note": "ClusterDown is firing, so symptom warnings in that cluster are inhibited.",
          "vars": {
            "Suppressed": "warnings in down cluster"
          }
        },
        {
          "from": "silence",
          "to": "am",
          "label": "mute during deploy",
          "note": "Planned work: create a silence.",
          "vars": {
            "Silence": "2h during 3 PM deploy"
          }
        },
        {
          "from": "am",
          "to": "slack",
          "label": "only unmatched warnings",
          "kind": "ok",
          "note": "Less noise, more signal.",
          "vars": {
            "Slack_messages": "only real ones"
          }
        }
      ]
    }
  ]
};
