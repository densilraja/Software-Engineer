FLOWS["sre/backup-restore-drills"] = {
  "title": "Automated monthly PITR restore drill",
  "nodes": [
    {
      "id": "db",
      "label": "Prod DB",
      "sub": "snapshots + WAL",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "s3",
      "label": "Backup Vault",
      "sub": "cross-region",
      "icon": "🪣",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "dr",
      "label": "Drill DB",
      "sub": "temp restore",
      "icon": "🧪",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ok",
      "label": "Verify & Delete",
      "sub": "RTO = 11m",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Monthly drill",
      "steps": [
        {
          "from": "db",
          "to": "s3",
          "label": "WAL + snapshot",
          "note": "Continuous encrypted backups stream to an isolated account.",
          "vars": {
            "RPO": "< 1m"
          }
        },
        {
          "from": "s3",
          "to": "dr",
          "label": "PITR restore",
          "note": "Automated job restores into an isolated drill instance.",
          "vars": {
            "Elapsed": "11m"
          }
        },
        {
          "from": "dr",
          "to": "ok",
          "label": "rows verified",
          "kind": "ok",
          "note": "Sanity queries pass, RTO logged, temp DB destroyed.",
          "vars": {
            "Drill": "PASS"
          }
        }
      ]
    }
  ]
};
