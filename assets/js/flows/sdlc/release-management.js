FLOWS["sdlc/release-management"] = {
  "title": "A release, a SEV2 incident and the postmortem",
  "nodes": [
    {
      "id": "tag",
      "label": "Tag v2.8.0",
      "sub": "changelog",
      "icon": "🏷️",
      "x": 110,
      "y": 90
    },
    {
      "id": "staging",
      "label": "Staging",
      "sub": "prod-like",
      "icon": "🧪",
      "x": 360,
      "y": 90
    },
    {
      "id": "prod",
      "label": "Production",
      "sub": "flag: new-checkout",
      "icon": "🏭",
      "w": 170,
      "x": 620,
      "y": 90
    },
    {
      "id": "alert",
      "label": "Alert",
      "sub": "error rate 8%",
      "icon": "🚨",
      "x": 880,
      "y": 90
    },
    {
      "id": "ic",
      "label": "Incident commander",
      "sub": "SEV2",
      "icon": "🎖️",
      "w": 180,
      "x": 880,
      "y": 300
    },
    {
      "id": "status",
      "label": "Status page",
      "sub": "customers informed",
      "icon": "📢",
      "w": 170,
      "x": 620,
      "y": 300
    },
    {
      "id": "pm",
      "label": "Postmortem",
      "sub": "blameless",
      "icon": "📝",
      "x": 360,
      "y": 400
    },
    {
      "id": "actions",
      "label": "Action items",
      "sub": "owners + dates",
      "icon": "✅",
      "w": 160,
      "x": 110,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Release & incident",
      "steps": [
        {
          "from": "tag",
          "to": "staging",
          "label": "deploy artifact",
          "note": "The same build is promoted through environments.",
          "vars": {
            "Version": "v2.8.0"
          }
        },
        {
          "from": "staging",
          "to": "prod",
          "label": "deploy, flag at 10%",
          "note": "Code is live, feature exposed to 10% of users.",
          "vars": {
            "Flag": "10% of users"
          }
        },
        {
          "from": "prod",
          "to": "alert",
          "label": "checkout errors ↑",
          "kind": "err",
          "note": "Monitoring detects the problem (MTTD).",
          "vars": {
            "Checkout_errors": "7%"
          }
        },
        {
          "from": "alert",
          "to": "ic",
          "label": "page on-call, declare SEV2",
          "note": "Roles assigned: commander, tech lead, comms.",
          "vars": {
            "Severity": "SEV2"
          }
        },
        {
          "from": "ic",
          "to": "prod",
          "label": "mitigate: flag off",
          "kind": "ok",
          "note": "Restore service first; root cause later (MTTR: 9 min).",
          "vars": {
            "Flag": "off",
            "MTTR": "9 min"
          }
        },
        {
          "from": "ic",
          "to": "status",
          "label": "update customers",
          "note": "Communicate early and regularly.",
          "vars": {
            "Status_page": "updated"
          }
        },
        {
          "from": "ic",
          "to": "pm",
          "label": "within 48 h",
          "note": "Timeline, impact, 5 whys: a missing null check + no alert on payment provider timeouts."
        },
        {
          "from": "pm",
          "to": "actions",
          "label": "fix, add test, add alert",
          "kind": "ok",
          "note": "Systems improve; nobody is blamed.",
          "vars": {
            "Actions": "3 (fix, test, alert)"
          }
        }
      ]
    }
  ]
};
