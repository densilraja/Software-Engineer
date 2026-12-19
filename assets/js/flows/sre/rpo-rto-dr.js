FLOWS["sre/rpo-rto-dr"] = {
  "title": "Pilot Light failover during a regional outage",
  "nodes": [
    {
      "id": "r53",
      "label": "Route 53",
      "sub": "DNS failover",
      "icon": "🌍",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 155
    },
    {
      "id": "r2",
      "label": "ap-southeast-1",
      "sub": "Pilot Light",
      "icon": "☁️",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 155
    },
    {
      "id": "r1",
      "label": "ap-south-1",
      "sub": "Primary (DOWN)",
      "icon": "🔥",
      "w": 154,
      "h": 62,
      "x": 250,
      "y": 360
    },
    {
      "id": "db2",
      "label": "DR Replica",
      "sub": "promoted primary",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 750,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Region failover",
      "steps": [
        {
          "at": "r1",
          "label": "region outage",
          "kind": "err",
          "note": "Primary region loses connectivity.",
          "vars": {
            "Primary": "DOWN",
            "RPO": "~5s"
          }
        },
        {
          "from": "r2",
          "to": "db2",
          "label": "promote replica",
          "note": "DR replica promoted to writable primary; app pods scale up.",
          "vars": {
            "DR_DB": "Primary"
          }
        },
        {
          "from": "r53",
          "to": "r2",
          "label": "shift DNS 100%",
          "kind": "ok",
          "note": "Route 53 routes users to Singapore in under 15 minutes.",
          "vars": {
            "RTO": "12 min",
            "Status": "Recovered"
          }
        }
      ]
    }
  ]
};
