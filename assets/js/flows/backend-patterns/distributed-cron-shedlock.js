FLOWS["backend-patterns/distributed-cron-shedlock"] = {
  "title": "3 pods racing for a ShedLock at 2:00 AM",
  "nodes": [
    {
      "id": "p1",
      "label": "Pod 1",
      "sub": "wins lock",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "lk",
      "label": "shedlock table",
      "sub": "PK(name)",
      "icon": "🔒",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "jb",
      "label": "Payout Job",
      "sub": "runs once",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "p2",
      "label": "Pod 2 & 3",
      "sub": "skip cleanly",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Single execution",
      "steps": [
        {
          "from": "p1",
          "to": "lk",
          "label": "INSERT lock",
          "kind": "ok",
          "note": "Pod 1 acquires dailyPayoutJob for 15 minutes.",
          "vars": {
            "Lock_Owner": "Pod 1",
            "Runs": "1"
          }
        },
        {
          "from": "p2",
          "to": "lk",
          "label": "already locked",
          "note": "Pods 2 & 3 see valid lock_until and exit immediately.",
          "vars": {
            "Skipped": "2 pods"
          }
        },
        {
          "from": "p1",
          "to": "jb",
          "label": "settle payouts",
          "kind": "ok",
          "note": "Payouts run exactly once with zero duplicate transfers.",
          "vars": {
            "Duplicates": "0"
          }
        }
      ]
    }
  ]
};
