FLOWS["linux/cron-jobs"] = {
  "title": "Cron daemon execution",
  "nodes": [
    {
      "id": "cd",
      "label": "crond",
      "sub": "checks every min",
      "icon": "⏰",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "fl",
      "label": "flock",
      "sub": "prevent overlap",
      "icon": "🔒",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "sh",
      "label": "backup.sh",
      "sub": "runs job",
      "icon": "⚙️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "lg",
      "label": "backup.log",
      "sub": "stdout + stderr",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "02:30 trigger",
      "steps": [
        {
          "from": "cd",
          "to": "fl",
          "label": "30 2 * * *",
          "note": "crond triggers at 02:30."
        },
        {
          "from": "fl",
          "to": "sh",
          "label": "lock acquired",
          "note": "Ensures previous run finished."
        },
        {
          "from": "sh",
          "to": "lg",
          "label": "write output",
          "kind": "ok",
          "note": "Output captured for troubleshooting."
        }
      ]
    }
  ]
};
