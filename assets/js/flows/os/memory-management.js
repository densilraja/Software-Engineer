FLOWS["os/memory-management"] = {
  "title": "Base/limit translation and external fragmentation",
  "nodes": [
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "logical addr 300",
      "icon": "🧮",
      "x": 100,
      "y": 240
    },
    {
      "id": "mmu",
      "label": "MMU",
      "sub": "base 10000 · limit 4000",
      "icon": "🔀",
      "w": 190,
      "x": 360,
      "y": 240
    },
    {
      "id": "trap",
      "label": "Trap",
      "sub": "segfault",
      "icon": "⛔",
      "x": 360,
      "y": 440
    },
    {
      "id": "p1",
      "label": "P1 block",
      "sub": "10000–13999",
      "icon": "🟦",
      "w": 160,
      "x": 680,
      "y": 60
    },
    {
      "id": "hole1",
      "label": "Free 50K",
      "sub": "hole",
      "icon": "⬜",
      "x": 680,
      "y": 175
    },
    {
      "id": "p2",
      "label": "P2 block",
      "sub": "200K",
      "icon": "🟩",
      "x": 680,
      "y": 290
    },
    {
      "id": "hole2",
      "label": "Free 60K",
      "sub": "hole",
      "icon": "⬜",
      "x": 680,
      "y": 405
    },
    {
      "id": "p3",
      "label": "P3 request",
      "sub": "needs 100K",
      "icon": "🟥",
      "w": 160,
      "x": 900,
      "y": 240
    }
  ],
  "scenarios": [
    {
      "name": "Translate",
      "steps": [
        {
          "from": "cpu",
          "to": "mmu",
          "label": "load [300]",
          "note": "The program uses logical address 300.",
          "vars": {
            "Logical": "300"
          }
        },
        {
          "at": "mmu",
          "label": "300 < limit ✓ → 10000+300",
          "kind": "ok",
          "note": "Check the limit, then add the base register.",
          "vars": {
            "Physical": "10300"
          }
        },
        {
          "from": "mmu",
          "to": "p1",
          "label": "physical 10300",
          "kind": "ok",
          "note": "The process never knows its real location."
        },
        {
          "from": "cpu",
          "to": "mmu",
          "label": "load [5000]",
          "note": "A buggy pointer goes past the end.",
          "vars": {
            "Logical": "5000 (limit 4000)"
          }
        },
        {
          "from": "mmu",
          "to": "trap",
          "label": "5000 ≥ 4000",
          "kind": "err",
          "note": "Protection fault: the OS kills the process (segmentation fault).",
          "vars": {
            "Result": "segmentation fault"
          }
        }
      ]
    },
    {
      "name": "External fragmentation",
      "steps": [
        {
          "from": "p3",
          "to": "hole1",
          "label": "fits in 50K? no",
          "kind": "err",
          "note": "First fit checks the first hole.",
          "vars": {
            "Need": "100K",
            "Hole_1": "50K"
          }
        },
        {
          "from": "p3",
          "to": "hole2",
          "label": "fits in 60K? no",
          "kind": "err",
          "note": "Total free = 110K but no single hole is 100K.",
          "vars": {
            "Free_total": "110K",
            "Fits": "no"
          }
        },
        {
          "at": "p2",
          "label": "compaction: slide P2 down",
          "kind": "warn",
          "note": "Compaction merges holes but means copying memory: expensive.",
          "vars": {
            "Compaction": "copying P2"
          }
        },
        {
          "at": "p3",
          "label": "paging avoids this",
          "kind": "ok",
          "note": "With paging P3's 25 pages can go in any free frames (next page).",
          "vars": {
            "Fix": "paging, 25 pages anywhere"
          }
        }
      ]
    }
  ]
};
