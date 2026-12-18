FLOWS["linux/bash-scripting"] = {
  "title": "Bash script execution",
  "nodes": [
    {
      "id": "sh",
      "label": "script.sh",
      "sub": "set -euo pipefail",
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
          "label": "start",
          "note": "Strict mode armed before iterating."
        },
        {
          "from": "lp",
          "to": "fn",
          "label": "call with \"$u\"",
          "note": "Quoted variable prevents word splitting."
        },
        {
          "from": "fn",
          "to": "ex",
          "label": "0 OK",
          "kind": "ok",
          "note": "Exits 0 if all URLs respond 2xx."
        }
      ]
    }
  ]
};
