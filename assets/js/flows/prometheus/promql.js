FLOWS["prometheus/promql"] = {
  "title": "From raw counters to error ratio and p99 latency",
  "nodes": [
    {
      "id": "raw",
      "label": "Raw series",
      "sub": "per pod, per status",
      "icon": "🧵",
      "x": 110,
      "y": 250
    },
    {
      "id": "sel",
      "label": "Selector",
      "sub": "{service=\"orders\"}[5m]",
      "icon": "🎯",
      "w": 200,
      "x": 340,
      "y": 120
    },
    {
      "id": "rate",
      "label": "rate()",
      "sub": "per-second",
      "icon": "📈",
      "x": 340,
      "y": 380
    },
    {
      "id": "sum",
      "label": "sum by (service)",
      "sub": "drop pod labels",
      "icon": "➕",
      "w": 180,
      "x": 600,
      "y": 250
    },
    {
      "id": "ratio",
      "label": "Error ratio",
      "sub": "5xx / all = 0.8%",
      "icon": "➗",
      "w": 170,
      "x": 860,
      "y": 120
    },
    {
      "id": "p99",
      "label": "p99 latency",
      "sub": "histogram_quantile",
      "icon": "⏱️",
      "w": 170,
      "x": 860,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "p99",
      "steps": [
        {
          "from": "raw",
          "to": "rate",
          "label": "rate(_bucket[5m])",
          "note": "Rate of each histogram bucket."
        },
        {
          "from": "rate",
          "to": "sum",
          "label": "sum by (le)",
          "note": "Keep the le label — the quantile needs it."
        },
        {
          "from": "sum",
          "to": "p99",
          "label": "histogram_quantile(0.99, …)",
          "kind": "ok",
          "note": "Estimated 99th percentile across all pods."
        }
      ]
    },
    {
      "name": "Error ratio",
      "steps": [
        {
          "from": "raw",
          "to": "sel",
          "label": "pick orders series",
          "note": "Label matchers select the series; [5m] makes a range vector."
        },
        {
          "from": "sel",
          "to": "rate",
          "label": "rate(...[5m])",
          "note": "Turn ever-growing counters into requests per second."
        },
        {
          "from": "rate",
          "to": "sum",
          "label": "sum by (service)",
          "note": "Rate first, then sum across pods."
        },
        {
          "from": "sum",
          "to": "ratio",
          "label": "5xx rate / total rate",
          "kind": "ok",
          "note": "A single number you can graph and alert on."
        }
      ]
    }
  ]
};
