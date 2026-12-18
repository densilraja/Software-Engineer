FLOWS["os"] = {
  "title": "Process life cycle, scheduling and virtual memory",
  "nodes": [
    {
      "id": "new",
      "label": "New",
      "sub": "fork() / exec()",
      "icon": "🐣",
      "x": 100,
      "y": 110
    },
    {
      "id": "ready",
      "label": "Ready queue",
      "sub": "waiting for CPU",
      "icon": "⏳",
      "x": 330,
      "y": 110
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "CFS / round robin",
      "icon": "🧮",
      "x": 560,
      "y": 110
    },
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "running",
      "icon": "🧠",
      "x": 790,
      "y": 110
    },
    {
      "id": "io",
      "label": "Waiting",
      "sub": "blocked on I/O",
      "icon": "💤",
      "x": 560,
      "y": 270
    },
    {
      "id": "disk",
      "label": "Disk / device",
      "sub": "interrupt when done",
      "icon": "💽",
      "x": 330,
      "y": 270
    },
    {
      "id": "term",
      "label": "Terminated",
      "sub": "exit() → zombie",
      "icon": "🏁",
      "x": 900,
      "y": 270,
      "w": 140
    },
    {
      "id": "mmu",
      "label": "MMU + TLB",
      "sub": "address translation",
      "icon": "🔎",
      "x": 790,
      "y": 430
    },
    {
      "id": "pt",
      "label": "Page table",
      "sub": "virtual → physical",
      "icon": "📑",
      "x": 560,
      "y": 430
    },
    {
      "id": "ram",
      "label": "RAM",
      "sub": "page frames",
      "icon": "🧱",
      "x": 330,
      "y": 430
    },
    {
      "id": "swap",
      "label": "Swap",
      "sub": "backing store",
      "icon": "🗄️",
      "x": 100,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Process states",
      "steps": [
        {
          "from": "new",
          "to": "ready",
          "label": "admitted",
          "note": "The OS creates a PCB (PID, registers, memory map, open files) and puts the process in the ready queue."
        },
        {
          "from": "ready",
          "to": "sched",
          "label": "pick next",
          "note": "The short-term scheduler chooses which ready process gets the CPU."
        },
        {
          "from": "sched",
          "to": "cpu",
          "label": "dispatch",
          "note": "Context switch: save the old PCB's registers, load the new one, switch the address space."
        },
        {
          "at": "cpu",
          "label": "time slice expires",
          "note": "A timer interrupt fires after the quantum, which makes the scheduling preemptive."
        },
        {
          "from": "cpu",
          "to": "ready",
          "label": "preempted",
          "kind": "warn",
          "note": "Running → Ready."
        },
        {
          "from": "ready",
          "to": "cpu",
          "label": "dispatched again",
          "note": "Later it gets the CPU back."
        },
        {
          "from": "cpu",
          "to": "io",
          "label": "read(fd)",
          "note": "The process issues a blocking system call."
        },
        {
          "from": "io",
          "to": "disk",
          "label": "DMA request",
          "note": "The driver programs the device."
        },
        {
          "from": "disk",
          "to": "ready",
          "label": "I/O interrupt",
          "kind": "ok",
          "note": "Completion raises an interrupt and the process moves Waiting → Ready (not straight to Running)."
        },
        {
          "from": "ready",
          "to": "cpu",
          "label": "run",
          "note": "Scheduled again."
        },
        {
          "from": "cpu",
          "to": "term",
          "label": "exit(0)",
          "note": "The process exits and stays a zombie until the parent calls wait() to read its exit status."
        }
      ]
    },
    {
      "name": "Page fault",
      "steps": [
        {
          "from": "cpu",
          "to": "mmu",
          "label": "load 0x7ff3a010",
          "note": "The CPU only sees virtual addresses."
        },
        {
          "at": "mmu",
          "label": "TLB miss",
          "kind": "warn",
          "note": "The TLB is a small cache of recent translations."
        },
        {
          "from": "mmu",
          "to": "pt",
          "label": "lookup page 0x7ff3a",
          "note": "Page table entry has valid bit = 0: the page is not in RAM."
        },
        {
          "from": "pt",
          "to": "cpu",
          "label": "page fault trap",
          "kind": "err",
          "note": "The hardware raises a page fault and the kernel's handler takes over; the process is blocked."
        },
        {
          "from": "swap",
          "to": "ram",
          "label": "read page in",
          "slow": true,
          "note": "The kernel finds a free frame (evicting a victim with LRU-like replacement if needed) and reads the page from disk."
        },
        {
          "from": "ram",
          "to": "pt",
          "label": "frame 0x1A3, valid=1",
          "kind": "ok",
          "note": "The page table is updated with the frame number."
        },
        {
          "from": "pt",
          "to": "mmu",
          "label": "update TLB",
          "note": "The instruction is restarted and the translation is now cached."
        },
        {
          "from": "mmu",
          "to": "cpu",
          "label": "data",
          "kind": "ok",
          "note": "The load completes."
        }
      ]
    }
  ]
};
