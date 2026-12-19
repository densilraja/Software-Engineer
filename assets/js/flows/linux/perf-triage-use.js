FLOWS["linux/perf-triage-use"] = {
  "title": "60-second Linux USE triage",
  "nodes": [
    {
      "id": "dm",
      "label": "1. dmesg -T",
      "sub": "OOM / errors?",
      "icon": "🔍",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "vm",
      "label": "2. vmstat 1",
      "sub": "r / swap / wa",
      "icon": "📊",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "io",
      "label": "3. iostat -xz",
      "sub": "disk await",
      "icon": "💾",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ok",
      "label": "Root Cause",
      "sub": "EBS IOPS full",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "60s triage",
      "steps": [
        {
          "from": "dm",
          "to": "vm",
          "label": "no OOM",
          "note": "dmesg shows no kernel OOM kills.",
          "vars": {
            "OOM": "None"
          }
        },
        {
          "from": "vm",
          "to": "io",
          "label": "wa = 72%",
          "kind": "warn",
          "note": "vmstat reveals CPU waiting 72% on disk I/O.",
          "vars": {
            "IOWait": "72%"
          }
        },
        {
          "from": "io",
          "to": "ok",
          "label": "%util = 99%",
          "kind": "ok",
          "note": "iostat confirms EBS gp3 IOPS maxed out -> bump IOPS online.",
          "vars": {
            "Bottleneck": "Disk I/O"
          }
        }
      ]
    }
  ]
};
