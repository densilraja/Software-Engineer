FLOWS["performance"] = {
  "title": "Find & fix a bottleneck systematically",
  "nodes": [
    {
      "id": "k6",
      "label": "k6 Load Test",
      "sub": "500 VUs",
      "icon": "⚡",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "app",
      "label": "order-api",
      "sub": "p95 = 1.8s",
      "icon": "☕",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "pr",
      "label": "Profiler / Dump",
      "sub": "JFR + jstack",
      "icon": "🔬",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ok",
      "label": "Fix & Retest",
      "sub": "p95 = 42ms",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Measure → Fix",
      "steps": [
        {
          "from": "k6",
          "to": "app",
          "label": "ramp 500 VUs",
          "kind": "warn",
          "note": "Load test reveals latency knee at 350 req/s.",
          "vars": {
            "p95": "1800ms",
            "CPU": "15%"
          }
        },
        {
          "from": "app",
          "to": "pr",
          "label": "jstack dump",
          "note": "80 threads parked waiting for HikariCP connection.",
          "vars": {
            "Blocked": "80 threads"
          }
        },
        {
          "from": "pr",
          "to": "ok",
          "label": "add index + retest",
          "kind": "ok",
          "note": "SQL query drops 200ms -> 2ms; p95 falls to 42ms.",
          "vars": {
            "p95": "42ms",
            "Errors": "0%"
          }
        }
      ]
    }
  ]
};
