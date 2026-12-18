FLOWS["logging/alerting-sli-slo-sla"] = {
  "title": "Symptom-based alerting",
  "nodes": [
    {
      "id": "sli",
      "label": "SLI",
      "sub": "1.8% 5xx rate",
      "icon": "📈",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "slo",
      "label": "SLO / Budget",
      "sub": "0.1% target",
      "icon": "⚖️",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "am",
      "label": "Alertmanager",
      "sub": "dedupe + route",
      "icon": "🔔",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "on",
      "label": "On-Call",
      "sub": "PagerDuty + runbook",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Budget burn",
      "steps": [
        {
          "from": "sli",
          "to": "slo",
          "label": "1.8% > 0.1%",
          "kind": "err",
          "note": "Error rate burns through the 30-day budget rapidly."
        },
        {
          "from": "slo",
          "to": "am",
          "label": "FIRING (for 5m)",
          "kind": "err",
          "note": "Prometheus fires after 5m to filter transient blips."
        },
        {
          "from": "am",
          "to": "on",
          "label": "page + runbook",
          "note": "Alertmanager groups duplicates and pages on-call with a runbook link."
        }
      ]
    }
  ]
};
