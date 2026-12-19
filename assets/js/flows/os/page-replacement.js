FLOWS["os/page-replacement"] = {
  "title": "LRU with 3 frames on 7 0 1 2 0 3 0 4",
  "nodes": [
    {
      "id": "ref",
      "label": "Reference string",
      "sub": "7 0 1 2 0 3 0 4",
      "icon": "🔢",
      "w": 190,
      "x": 130,
      "y": 240
    },
    {
      "id": "f1",
      "label": "Frame 1",
      "sub": "",
      "icon": "🔲",
      "x": 450,
      "y": 90
    },
    {
      "id": "f2",
      "label": "Frame 2",
      "sub": "",
      "icon": "🔲",
      "x": 450,
      "y": 240
    },
    {
      "id": "f3",
      "label": "Frame 3",
      "sub": "",
      "icon": "🔲",
      "x": 450,
      "y": 390
    },
    {
      "id": "lru",
      "label": "LRU tracker",
      "sub": "recency order",
      "icon": "🕒",
      "w": 160,
      "x": 760,
      "y": 90
    },
    {
      "id": "disk",
      "label": "Disk",
      "sub": "evicted pages",
      "icon": "💽",
      "x": 760,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "LRU",
      "steps": [
        {
          "from": "ref",
          "to": "f1",
          "label": "7 → fault",
          "kind": "warn",
          "note": "Empty frames fill first: 7.",
          "vars": {
            "Frames": "[7, -, -]",
            "Faults": "1"
          }
        },
        {
          "from": "ref",
          "to": "f2",
          "label": "0 → fault",
          "kind": "warn",
          "note": "Frames: [7, 0, -].",
          "vars": {
            "Frames": "[7, 0, -]",
            "Faults": "2"
          }
        },
        {
          "from": "ref",
          "to": "f3",
          "label": "1 → fault",
          "kind": "warn",
          "note": "Frames: [7, 0, 1].",
          "vars": {
            "Frames": "[7, 0, 1]",
            "Faults": "3"
          }
        },
        {
          "from": "lru",
          "to": "f1",
          "label": "2: evict 7 (least recent)",
          "kind": "err",
          "note": "Memory is full."
        },
        {
          "from": "f1",
          "to": "disk",
          "label": "7 out, 2 in",
          "note": "Frames: [2, 0, 1].",
          "vars": {
            "Frames": "[2, 0, 1]",
            "Faults": "4"
          }
        },
        {
          "from": "ref",
          "to": "f2",
          "label": "0 → hit",
          "kind": "ok",
          "note": "0 is in memory; it becomes most recent.",
          "vars": {
            "Hits": "1"
          }
        },
        {
          "from": "lru",
          "to": "f3",
          "label": "3: evict 1",
          "kind": "err",
          "note": "Order of recency: 1 (oldest), 2, 0.",
          "vars": {
            "Frames": "[2, 0, 3]",
            "Faults": "5"
          }
        },
        {
          "from": "ref",
          "to": "f2",
          "label": "0 → hit",
          "kind": "ok",
          "note": "Another hit.",
          "vars": {
            "Hits": "2"
          }
        },
        {
          "from": "lru",
          "to": "f1",
          "label": "4: evict 2",
          "kind": "err",
          "note": "Frames: [4, 0, 3].",
          "vars": {
            "Frames": "[4, 0, 3]",
            "Faults": "6"
          }
        }
      ]
    },
    {
      "name": "Clock",
      "steps": [
        {
          "at": "lru",
          "label": "hand points at frame 1",
          "note": "Clock keeps a reference bit per frame, set by hardware on access."
        },
        {
          "from": "lru",
          "to": "f1",
          "label": "bit 1 → clear, skip",
          "kind": "warn",
          "note": "Recently used pages get a second chance.",
          "vars": {
            "Frame_1": "second chance"
          }
        },
        {
          "from": "lru",
          "to": "f2",
          "label": "bit 1 → clear, skip",
          "kind": "warn",
          "note": "Move on."
        },
        {
          "from": "lru",
          "to": "f3",
          "label": "bit 0 → evict",
          "kind": "ok",
          "note": "The first page not used since the last sweep is replaced: an approximation of LRU.",
          "vars": {
            "Evicted": "frame 3"
          }
        }
      ]
    }
  ]
};
