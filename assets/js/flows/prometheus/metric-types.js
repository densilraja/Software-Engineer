FLOWS["prometheus/metric-types"] = {
  "title": "Counter, gauge, histogram — and the cardinality trap",
  "nodes": [
    {
      "id": "app",
      "label": "orders service",
      "icon": "☕",
      "x": 110,
      "y": 250
    },
    {
      "id": "counter",
      "label": "Counter",
      "sub": "requests_total ↑ only",
      "icon": "➕",
      "w": 180,
      "x": 420,
      "y": 80
    },
    {
      "id": "gauge",
      "label": "Gauge",
      "sub": "queue_size ↕",
      "icon": "🌡️",
      "x": 420,
      "y": 220
    },
    {
      "id": "hist",
      "label": "Histogram",
      "sub": "le=0.1,0.25,0.5,+Inf",
      "icon": "📶",
      "w": 190,
      "x": 420,
      "y": 360
    },
    {
      "id": "query",
      "label": "PromQL",
      "sub": "rate / value / quantile",
      "icon": "🔍",
      "w": 180,
      "x": 780,
      "y": 220
    },
    {
      "id": "boom",
      "label": "user_id label",
      "sub": "1M series → OOM",
      "icon": "💥",
      "w": 170,
      "x": 780,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Types",
      "steps": [
        {
          "from": "app",
          "to": "counter",
          "label": "inc() per request",
          "note": "Counters only go up (reset on restart)."
        },
        {
          "from": "counter",
          "to": "query",
          "label": "rate(x[5m])",
          "note": "Always query counters with rate()/increase()."
        },
        {
          "from": "app",
          "to": "gauge",
          "label": "set(17)",
          "note": "Gauges are current values."
        },
        {
          "from": "gauge",
          "to": "query",
          "label": "raw value",
          "note": "Raw value"
        },
        {
          "from": "app",
          "to": "hist",
          "label": "observe(0.18s)",
          "note": "Increments every bucket with le ≥ 0.18, plus _sum and _count."
        },
        {
          "from": "hist",
          "to": "query",
          "label": "histogram_quantile(0.99, …)",
          "kind": "ok",
          "note": "Buckets aggregate across pods, unlike summaries."
        }
      ]
    },
    {
      "name": "Cardinality",
      "steps": [
        {
          "from": "app",
          "to": "boom",
          "label": "label user_id=…",
          "kind": "err",
          "note": "Each unique label value creates a new time series."
        },
        {
          "at": "boom",
          "label": "memory explodes",
          "kind": "err",
          "note": "Keep labels bounded: method, status, route template."
        }
      ]
    }
  ]
};
