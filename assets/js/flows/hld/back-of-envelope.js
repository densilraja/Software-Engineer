FLOWS["hld/back-of-envelope"] = {
  "title": "Sizing the food app in two minutes",
  "nodes": [
    {
      "id": "dau",
      "label": "Daily users",
      "sub": "10 million",
      "icon": "👥",
      "x": 120,
      "y": 260
    },
    {
      "id": "qps",
      "label": "Average QPS",
      "sub": "DAU × actions / 1e5",
      "icon": "🧮",
      "x": 340,
      "y": 120
    },
    {
      "id": "peak",
      "label": "Peak QPS",
      "sub": "× 5 at 8 PM",
      "icon": "📈",
      "x": 580,
      "y": 120
    },
    {
      "id": "store",
      "label": "Storage",
      "sub": "rows × size × days",
      "icon": "💾",
      "x": 340,
      "y": 400
    },
    {
      "id": "bw",
      "label": "Bandwidth",
      "sub": "QPS × response",
      "icon": "📡",
      "x": 580,
      "y": 400
    },
    {
      "id": "plan",
      "label": "Design choice",
      "sub": "cache, shards?",
      "icon": "🏗️",
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Estimate",
      "steps": [
        {
          "from": "dau",
          "to": "qps",
          "label": "menu reads",
          "note": "10M users × 5 opens / 100,000 seconds.",
          "vars": {
            "Reads": "500 per sec avg",
            "Orders": "30 per sec avg"
          }
        },
        {
          "from": "qps",
          "to": "peak",
          "label": "dinner rush",
          "note": "Peak is about 5 times the average.",
          "vars": {
            "Reads": "2,500 per sec peak",
            "Orders": "150 per sec peak"
          }
        },
        {
          "from": "dau",
          "to": "store",
          "label": "3M orders a day",
          "note": "About 1 KB per order row.",
          "vars": {
            "Storage": "3 GB per day, 5.5 TB in 5 years"
          }
        },
        {
          "from": "peak",
          "to": "bw",
          "label": "20 KB menus",
          "note": "Bandwidth out at peak.",
          "vars": {
            "Bandwidth": "50 MB/s"
          }
        },
        {
          "from": "peak",
          "to": "plan",
          "label": "what it means",
          "note": "150 writes per second fits one primary; 2,500 menu reads need a cache.",
          "kind": "ok",
          "vars": {
            "Decision": "1 DB primary + Redis + CDN"
          },
          "code": "long dau = 10_000_000L;\ndouble avgReads = dau * 5 / 86_400.0;     // about 580\ndouble avgWrites = dau * 0.3 / 86_400.0;  // about 35\nSystem.out.println(avgReads * 5 + \" reads/s at peak\");",
          "lang": "java"
        }
      ]
    }
  ]
};
