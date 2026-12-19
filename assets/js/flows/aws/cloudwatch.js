FLOWS["aws/cloudwatch"] = {
  "title": "Order errors spike at 9 PM, and someone opens SSH to the world",
  "nodes": [
    {
      "id": "app",
      "label": "Spring app",
      "sub": "JSON logs, Micrometer",
      "icon": "🖥️",
      "w": 170,
      "x": 110,
      "y": 110
    },
    {
      "id": "alb",
      "label": "ALB",
      "sub": "5XX metric",
      "icon": "⚖️",
      "x": 110,
      "y": 290
    },
    {
      "id": "admin",
      "label": "Engineer",
      "sub": "console / CLI",
      "icon": "👩‍💻",
      "x": 110,
      "y": 450
    },
    {
      "id": "logs",
      "label": "Log group",
      "sub": "/ecs/orders",
      "icon": "📜",
      "x": 400,
      "y": 70
    },
    {
      "id": "metrics",
      "label": "Metrics",
      "sub": "AWS/ApplicationELB",
      "icon": "📈",
      "w": 170,
      "x": 400,
      "y": 230
    },
    {
      "id": "trail",
      "label": "CloudTrail",
      "sub": "API audit",
      "icon": "🧾",
      "x": 400,
      "y": 420
    },
    {
      "id": "alarm",
      "label": "Alarm",
      "sub": "5XX > 10 ×3 min",
      "icon": "⏰",
      "w": 160,
      "x": 660,
      "y": 230
    },
    {
      "id": "sns",
      "label": "SNS on-call",
      "sub": "Slack · pager",
      "icon": "📣",
      "w": 160,
      "x": 880,
      "y": 110
    },
    {
      "id": "eb",
      "label": "EventBridge",
      "sub": "security rule",
      "icon": "🚨",
      "w": 160,
      "x": 660,
      "y": 420
    },
    {
      "id": "s3",
      "label": "S3 audit bucket",
      "sub": "locked",
      "icon": "🪣",
      "w": 160,
      "x": 880,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Audit",
      "steps": [
        {
          "from": "admin",
          "to": "trail",
          "label": "AuthorizeSecurityGroupIngress 0.0.0.0/0:22",
          "kind": "warn",
          "note": "Someone opens SSH to the world.",
          "vars": {
            "Risky_change": "SSH open to 0.0.0.0/0"
          }
        },
        {
          "from": "trail",
          "to": "s3",
          "label": "event record",
          "note": "Who, when, from which IP, with what parameters: kept for audit."
        },
        {
          "from": "trail",
          "to": "eb",
          "label": "matches rule",
          "note": "An EventBridge rule watches for risky API calls."
        },
        {
          "from": "eb",
          "to": "sns",
          "label": "security alert",
          "kind": "ok",
          "note": "The security team is alerted in seconds; a Lambda could even revert the rule.",
          "vars": {
            "Alerted": "security team"
          }
        }
      ]
    },
    {
      "name": "Error alarm",
      "steps": [
        {
          "from": "app",
          "to": "logs",
          "label": "ERROR DB timeout",
          "kind": "err",
          "note": "Structured logs stream to CloudWatch Logs.",
          "vars": {
            "Errors": "DB timeout"
          }
        },
        {
          "from": "alb",
          "to": "metrics",
          "label": "HTTPCode_Target_5XX_Count=40",
          "kind": "err",
          "note": "The ALB publishes per-minute metrics automatically.",
          "vars": {
            "5xx_per_min": "40"
          }
        },
        {
          "from": "metrics",
          "to": "alarm",
          "label": "3 of 3 periods breached",
          "note": "Evaluating over several periods avoids paging for a single blip."
        },
        {
          "at": "alarm",
          "label": "OK → ALARM",
          "kind": "warn",
          "note": "The state change triggers its actions.",
          "vars": {
            "Alarm": "ALARM"
          }
        },
        {
          "from": "alarm",
          "to": "sns",
          "label": "notify",
          "kind": "ok",
          "note": "On-call is paged.",
          "code": "filter @message like /ERROR/ | stats count(*) by bin(1m)",
          "vars": {
            "Paged": "on call"
          }
        }
      ]
    }
  ]
};
