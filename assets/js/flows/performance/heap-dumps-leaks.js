FLOWS["performance/heap-dumps-leaks"] = {
  "title": "Finding a memory leak with Eclipse MAT",
  "nodes": [
    {
      "id": "pod",
      "label": "catalog-pod",
      "sub": "RAM climbs 98%",
      "icon": "📦",
      "w": 154,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "hp",
      "label": "heap.hprof",
      "sub": "GC.heap_dump",
      "icon": "💾",
      "w": 154,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "mat",
      "label": "Eclipse MAT",
      "sub": "Dominator Tree",
      "icon": "🔬",
      "w": 154,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "fix",
      "label": "Bound Cache",
      "sub": "maxSize=10k",
      "icon": "✅",
      "w": 154,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Catch leak",
      "steps": [
        {
          "at": "pod",
          "label": "heap climbs",
          "kind": "err",
          "note": "Old Gen never drops after Full GC.",
          "vars": {
            "Old_Gen": "96%"
          }
        },
        {
          "from": "pod",
          "to": "hp",
          "label": "dump heap",
          "note": "Pod drained from Service and heap.hprof captured.",
          "vars": {
            "File": "heap.hprof"
          }
        },
        {
          "from": "hp",
          "to": "mat",
          "label": "Leak Suspects",
          "note": "Dominator Tree shows MenuCache retaining 82% of heap.",
          "vars": {
            "Culprit": "MenuCache"
          }
        },
        {
          "from": "mat",
          "to": "fix",
          "label": "add Caffeine LRU",
          "kind": "ok",
          "note": "Bounded cache with TTL restores clean sawtooth memory.",
          "vars": {
            "Old_Gen": "34%"
          }
        }
      ]
    }
  ]
};
