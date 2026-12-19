FLOWS["performance/gc-tuning"] = {
  "title": "G1GC vs ZGC pause behaviour under dinner rush",
  "nodes": [
    {
      "id": "req",
      "label": "Live Requests",
      "sub": "1,000 req/s",
      "icon": "📨",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 155
    },
    {
      "id": "g1",
      "label": "G1GC",
      "sub": "~15ms pause",
      "icon": "🧹",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "p99",
      "label": "p99 Latency",
      "sub": "stays flat",
      "icon": "📈",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 155
    },
    {
      "id": "zgc",
      "label": "Gen ZGC",
      "sub": "<1ms concurrent",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 360
    }
  ],
  "scenarios": [
    {
      "name": "Compare collectors",
      "steps": [
        {
          "from": "req",
          "to": "g1",
          "label": "default GC",
          "note": "G1GC collects young regions with brief ~15ms pauses.",
          "vars": {
            "Collector": "G1GC",
            "Pause": "15ms"
          }
        },
        {
          "from": "req",
          "to": "zgc",
          "label": "-XX:+UseZGC",
          "note": "ZGC compacts concurrently while app threads keep running.",
          "vars": {
            "Collector": "ZGC",
            "Pause": "0.4ms"
          }
        },
        {
          "from": "zgc",
          "to": "p99",
          "label": "smooth p99",
          "kind": "ok",
          "note": "Zero checkout spikes even on large heaps.",
          "vars": {
            "p99": "18ms"
          }
        }
      ]
    }
  ]
};
