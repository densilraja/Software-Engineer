FLOWS["os/paging-virtual-memory"] = {
  "title": "TLB hit, TLB miss with a page-table walk, and a page fault",
  "nodes": [
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "virt 0x3A7C",
      "icon": "🧮",
      "x": 100,
      "y": 240
    },
    {
      "id": "tlb",
      "label": "TLB",
      "sub": "recent translations",
      "icon": "⚡",
      "w": 160,
      "x": 340,
      "y": 100
    },
    {
      "id": "pt",
      "label": "Page table",
      "sub": "page 3 → ?",
      "icon": "📒",
      "x": 340,
      "y": 380
    },
    {
      "id": "os",
      "label": "OS fault handler",
      "sub": "",
      "icon": "🧠",
      "w": 170,
      "x": 620,
      "y": 380
    },
    {
      "id": "ram",
      "label": "RAM",
      "sub": "frame 0x91",
      "icon": "🧠",
      "x": 620,
      "y": 100
    },
    {
      "id": "disk",
      "label": "Disk / swap",
      "sub": "page stored",
      "icon": "💽",
      "x": 880,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "TLB hit",
      "steps": [
        {
          "from": "cpu",
          "to": "tlb",
          "label": "page 3?",
          "note": "Split address: page 0x3, offset 0xA7C.",
          "vars": {
            "Page": "3",
            "Offset": "0xA7C"
          }
        },
        {
          "from": "tlb",
          "to": "ram",
          "label": "hit → frame 0x91 + 0xA7C",
          "kind": "ok",
          "note": "Translation in ~1 ns, then a single memory access.",
          "vars": {
            "TLB": "hit",
            "Time": "1 ns"
          }
        }
      ]
    },
    {
      "name": "Page fault",
      "steps": [
        {
          "from": "cpu",
          "to": "pt",
          "label": "page 9?",
          "note": "TLB miss, so the table is walked."
        },
        {
          "from": "pt",
          "to": "os",
          "label": "present = 0 → fault",
          "kind": "err",
          "note": "The page isn't in RAM.",
          "vars": {
            "Present": "0 (fault)"
          }
        },
        {
          "from": "os",
          "to": "disk",
          "label": "read page 9",
          "note": "A major fault: the thread blocks for disk I/O; another thread runs.",
          "vars": {
            "Thread": "blocked on disk"
          }
        },
        {
          "from": "disk",
          "to": "ram",
          "label": "load into free frame",
          "note": "If none is free, page replacement evicts one first."
        },
        {
          "from": "os",
          "to": "pt",
          "label": "update entry, present = 1",
          "kind": "ok",
          "note": "The page table now maps page 9.",
          "vars": {
            "Present": "1"
          }
        },
        {
          "from": "os",
          "to": "cpu",
          "label": "restart instruction",
          "kind": "ok",
          "note": "The access is retried and succeeds.",
          "vars": {
            "Access": "retried ok"
          }
        }
      ]
    },
    {
      "name": "TLB miss",
      "steps": [
        {
          "from": "cpu",
          "to": "tlb",
          "label": "page 7?",
          "kind": "warn",
          "note": "Not in the TLB.",
          "vars": {
            "TLB": "miss"
          }
        },
        {
          "from": "tlb",
          "to": "pt",
          "label": "walk 4 levels",
          "note": "The hardware walks the multi-level page table in memory."
        },
        {
          "from": "pt",
          "to": "tlb",
          "label": "present, frame 0x2C",
          "kind": "ok",
          "note": "The entry is cached in the TLB for next time.",
          "vars": {
            "Frame": "0x2C (cached)"
          }
        },
        {
          "from": "tlb",
          "to": "ram",
          "label": "access",
          "kind": "ok",
          "note": "Slower (extra memory reads) but no OS involvement."
        }
      ]
    }
  ]
};
