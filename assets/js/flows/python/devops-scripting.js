FLOWS["python/devops-scripting"] = {
  "title": "Evening cost saver",
  "nodes": [
    {
      "id": "cron",
      "label": "cron 20:00",
      "sub": "stop_dev.py",
      "icon": "⏰",
      "x": 140,
      "y": 260
    },
    {
      "id": "boto",
      "label": "boto3",
      "sub": "EC2 client",
      "icon": "🐍",
      "x": 380,
      "y": 260
    },
    {
      "id": "ec2",
      "label": "EC2 API",
      "sub": "describe / stop",
      "icon": "☁️",
      "x": 640,
      "y": 260
    },
    {
      "id": "dev",
      "label": "dev instances",
      "sub": "tag env=dev",
      "icon": "🖥️",
      "x": 880,
      "y": 120
    },
    {
      "id": "slack",
      "label": "Slack",
      "sub": "report",
      "icon": "💬",
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Stop dev servers",
      "steps": [
        {
          "from": "cron",
          "to": "boto",
          "label": "run",
          "note": "cron starts the script with the venv python.",
          "vars": {
            "Time": "8 PM"
          }
        },
        {
          "from": "boto",
          "to": "ec2",
          "label": "describe_instances",
          "note": "Filter by tag env=dev and state running.",
          "vars": {
            "Found": "4 running dev servers"
          }
        },
        {
          "from": "ec2",
          "to": "dev",
          "label": "stop_instances",
          "note": "Matching instances are stopped.",
          "kind": "ok",
          "vars": {
            "Stopped": "4"
          }
        },
        {
          "from": "boto",
          "to": "slack",
          "label": "post summary",
          "note": "A message lists what was stopped.",
          "kind": "ok",
          "code": "ids = [i[\"InstanceId\"] for r in res[\"Reservations\"] for i in r[\"Instances\"]]\nif ids:\n    ec2.stop_instances(InstanceIds=ids)",
          "lang": "python",
          "vars": {
            "Saved": "about ₹1,200 tonight"
          }
        }
      ]
    }
  ]
};
