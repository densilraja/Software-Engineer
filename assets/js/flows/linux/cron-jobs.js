FLOWS["linux/cron-jobs"] = {
  "title": "Nightly backup of the orders database at 2:30 AM",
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
      "sub": "mysqldump + S3",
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
      "name": "2:30 AM run",
      "steps": [
        {
          "from": "cd",
          "to": "fl",
          "label": "30 2 * * *",
          "note": "cron starts the job at 2:30 AM, when order traffic is lowest.",
          "vars": {
            "Last_backup": "yesterday"
          }
        },
        {
          "from": "fl",
          "to": "sh",
          "label": "lock taken",
          "note": "flock makes sure last night's run is not still going, so two backups never overlap."
        },
        {
          "from": "sh",
          "to": "lg",
          "label": "write output to backup.log",
          "note": "The dump goes to S3 and the log says how big and how long.",
          "kind": "ok",
          "vars": {
            "Last_backup": "today 02:41",
            "Size": "3.2 GB"
          }
        }
      ]
    }
  ]
};
