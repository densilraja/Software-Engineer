FLOWS["os/io-interrupts"] = {
  "title": "Ravi's order request arrives at the server: DMA, interrupt, epoll",
  "nodes": [
    {
      "id": "nic",
      "label": "Network card",
      "sub": "packet in",
      "icon": "📶",
      "x": 100,
      "y": 120
    },
    {
      "id": "dma",
      "label": "DMA engine",
      "sub": "copies to RAM",
      "icon": "🚚",
      "x": 100,
      "y": 380
    },
    {
      "id": "ram",
      "label": "RAM ring buffer",
      "sub": "socket buffer",
      "icon": "🧠",
      "w": 170,
      "x": 380,
      "y": 380
    },
    {
      "id": "cpu",
      "label": "CPU",
      "sub": "running other work",
      "icon": "🧮",
      "x": 380,
      "y": 120
    },
    {
      "id": "kernel",
      "label": "IRQ handler + TCP stack",
      "sub": "softirq",
      "icon": "🧠",
      "w": 210,
      "x": 650,
      "y": 250
    },
    {
      "id": "epoll",
      "label": "epoll",
      "sub": "10k sockets watched",
      "icon": "👀",
      "w": 170,
      "x": 880,
      "y": 100
    },
    {
      "id": "loop",
      "label": "Event loop thread",
      "sub": "Netty / Nginx",
      "icon": "🔁",
      "w": 180,
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Packet arrives",
      "steps": [
        {
          "from": "nic",
          "to": "dma",
          "label": "frame received",
          "note": "The NIC has a packet for us.",
          "vars": {
            "Packet": "POST /orders from Ravi"
          }
        },
        {
          "from": "dma",
          "to": "ram",
          "label": "write into ring buffer",
          "note": "DMA copies bytes straight into memory; the CPU keeps doing other work.",
          "vars": {
            "RAM": "packet copied (CPU free)"
          }
        },
        {
          "from": "nic",
          "to": "cpu",
          "label": "IRQ",
          "kind": "warn",
          "note": "An interrupt tells the CPU the data is there."
        },
        {
          "from": "cpu",
          "to": "kernel",
          "label": "run handler",
          "note": "Top half acknowledges; the network stack processes TCP in a softirq.",
          "vars": {
            "TCP": "processed"
          }
        },
        {
          "from": "kernel",
          "to": "epoll",
          "label": "socket 42 readable",
          "note": "The socket is added to epoll's ready list.",
          "vars": {
            "Ready_sockets": "[42]"
          }
        },
        {
          "from": "epoll",
          "to": "loop",
          "label": "epoll_wait returns [42]",
          "kind": "ok",
          "note": "One thread learns which of thousands of sockets are ready.",
          "vars": {
            "Thread": "1 event loop for 10k users"
          }
        },
        {
          "from": "loop",
          "to": "ram",
          "label": "read(42) → no blocking",
          "kind": "ok",
          "note": "Data is already there, so the read returns immediately.",
          "vars": {
            "Read": "instant"
          }
        }
      ]
    },
    {
      "name": "Blocking model",
      "steps": [
        {
          "from": "loop",
          "to": "kernel",
          "label": "thread-per-connection read()",
          "note": "In the blocking model each connection has its own thread."
        },
        {
          "at": "loop",
          "label": "thread sleeps",
          "kind": "warn",
          "note": "Until data arrives, the thread holds a stack (~1 MB) doing nothing.",
          "vars": {
            "Thread": "sleeping, 1 MB stack"
          }
        },
        {
          "from": "kernel",
          "to": "loop",
          "label": "data → wake thread",
          "kind": "ok",
          "note": "Simple code, but 10k connections need 10k threads (or virtual threads).",
          "vars": {
            "Threads_needed": "10,000"
          }
        }
      ]
    }
  ]
};
