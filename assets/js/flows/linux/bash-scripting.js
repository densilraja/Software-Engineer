FLOWS["linux/bash-scripting"] = {
  "title": "A health check script for the food app's services",
  "nodes": [
    {
      "id": "sh",
      "label": "healthcheck.sh",
      "sub": "cron every minute",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "lp",
      "label": "for loop",
      "sub": "each URL",
      "icon": "🔁",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "fn",
      "label": "check_url()",
      "sub": "curl -fsS",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ex",
      "label": "exit code",
      "sub": "0 or 1",
      "icon": "✅",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Health check",
      "steps": [
        {
          "from": "sh",
          "to": "lp",
          "label": "set -euo pipefail, then loop",
          "note": "Strict mode stops on the first error. The loop goes over order, menu and payment URLs.",
          "vars": {
            "Checked": "0",
            "Failed": "0"
          }
        },
        {
          "from": "lp",
          "to": "fn",
          "label": "check \"$url\"",
          "note": "Quoting \"$url\" stops the value being split on spaces.",
          "vars": {
            "Checked": "3"
          }
        },
        {
          "from": "fn",
          "to": "ex",
          "label": "exit 0, all 200",
          "note": "All three answered 200. If one fails, the script exits 1 and cron's mail or the monitor alerts on call.",
          "kind": "ok"
        }
      ]
    }
  ]
};
