FLOWS["os/context-switching"] = {
  "title": "Timer interrupt switches the CPU from thread A to thread B",
  "nodes": [
    {
      "id": "a",
      "label": "Thread A",
      "sub": "running · PC=0x40",
      "icon": "🟦",
      "x": 110,
      "y": 110
    },
    {
      "id": "b",
      "label": "Thread B",
      "sub": "ready · PC=0x90",
      "icon": "🟩",
      "x": 110,
      "y": 400
    },
    {
      "id": "timer",
      "label": "Timer",
      "sub": "interrupt",
      "icon": "⏰",
      "x": 380,
      "y": 60
    },
    {
      "id": "kernel",
      "label": "Kernel",
      "sub": "interrupt handler",
      "icon": "🧠",
      "w": 170,
      "x": 380,
      "y": 250
    },
    {
      "id": "tcba",
      "label": "TCB A",
      "sub": "saved registers",
      "icon": "💾",
      "x": 650,
      "y": 110
    },
    {
      "id": "tcbb",
      "label": "TCB B",
      "sub": "saved registers",
      "icon": "💾",
      "x": 650,
      "y": 400
    },
    {
      "id": "sched",
      "label": "Scheduler",
      "sub": "pick next",
      "icon": "🎯",
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Switch",
      "steps": [
        {
          "from": "timer",
          "to": "kernel",
          "label": "IRQ: slice expired",
          "note": "The hardware timer interrupts A; the CPU jumps into kernel mode.",
          "vars": {
            "Running": "kernel (A interrupted)"
          }
        },
        {
          "from": "a",
          "to": "tcba",
          "label": "save PC, SP, registers",
          "note": "A's CPU state is stored so it can resume later exactly where it stopped.",
          "vars": {
            "Saved": "A's registers"
          }
        },
        {
          "from": "kernel",
          "to": "sched",
          "label": "who runs next?",
          "note": "The scheduler picks B from the ready queue.",
          "vars": {
            "Next": "B"
          }
        },
        {
          "from": "tcbb",
          "to": "kernel",
          "label": "load B's registers",
          "note": "If B belonged to another process, the page table register would also change (TLB flush)."
        },
        {
          "from": "kernel",
          "to": "b",
          "label": "return to user mode at 0x90",
          "kind": "ok",
          "note": "B continues.",
          "vars": {
            "Running": "B"
          }
        }
      ]
    },
    {
      "name": "Voluntary switch",
      "steps": [
        {
          "from": "b",
          "to": "kernel",
          "label": "read(socket) → no data",
          "note": "B makes a blocking system call."
        },
        {
          "at": "b",
          "label": "state: waiting",
          "kind": "warn",
          "note": "B can't continue, so it gives up the CPU voluntarily.",
          "vars": {
            "B": "waiting for socket data"
          }
        },
        {
          "from": "kernel",
          "to": "tcbb",
          "label": "save B",
          "note": "Same save procedure."
        },
        {
          "from": "tcba",
          "to": "kernel",
          "label": "restore A",
          "kind": "ok",
          "note": "A runs again until the data for B arrives (interrupt → B ready).",
          "vars": {
            "Running": "A"
          }
        }
      ]
    }
  ]
};
