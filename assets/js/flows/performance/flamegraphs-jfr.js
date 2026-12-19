FLOWS["performance/flamegraphs-jfr"] = {
  "title": "Finding a CPU hot spot with a 30s Flamegraph",
  "nodes": [
    {
      "id": "pod",
      "label": "search-pod",
      "sub": "CPU 94%",
      "icon": "🔥",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "ap",
      "label": "async-profiler",
      "sub": "30s sample",
      "icon": "🔬",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "fg",
      "label": "flame.html",
      "sub": "wide plateau",
      "icon": "📊",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ok",
      "label": "Precompile Regex",
      "sub": "CPU 28%",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Profile CPU",
      "steps": [
        {
          "from": "pod",
          "to": "ap",
          "label": "asprof -d 30",
          "note": "Samples stack traces at <1% overhead without stopping traffic.",
          "vars": {
            "CPU": "94%"
          }
        },
        {
          "from": "ap",
          "to": "fg",
          "label": "render HTML",
          "note": "Pattern.compile() spans 62% of the Flamegraph width!",
          "vars": {
            "Hot_Method": "62% CPU"
          }
        },
        {
          "from": "fg",
          "to": "ok",
          "label": "static final Pattern",
          "kind": "ok",
          "note": "Moving regex to a static constant cuts CPU from 94% to 28%.",
          "vars": {
            "CPU": "28%"
          }
        }
      ]
    }
  ]
};
