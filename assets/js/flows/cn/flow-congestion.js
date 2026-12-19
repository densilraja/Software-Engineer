FLOWS["cn/flow-congestion"] = {
  "title": "Slow start, a loss, and a full receiver buffer",
  "nodes": [
    {
      "id": "sender",
      "label": "Sender",
      "sub": "cwnd",
      "icon": "📤",
      "x": 110,
      "y": 250
    },
    {
      "id": "router",
      "label": "Bottleneck router",
      "sub": "queue fills",
      "icon": "🚥",
      "w": 180,
      "x": 450,
      "y": 110
    },
    {
      "id": "receiver",
      "label": "Receiver",
      "sub": "rwnd = free buffer",
      "icon": "📥",
      "w": 170,
      "x": 840,
      "y": 250
    },
    {
      "id": "app",
      "label": "Slow app",
      "sub": "reads late",
      "icon": "🐢",
      "x": 840,
      "y": 440
    },
    {
      "id": "graph",
      "label": "cwnd",
      "sub": "10→20→40→80→40",
      "icon": "📈",
      "w": 180,
      "x": 450,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Congestion control",
      "steps": [
        {
          "from": "sender",
          "to": "receiver",
          "label": "cwnd 10 segments",
          "note": "Slow start begins with ~10 segments in flight.",
          "vars": {
            "cwnd": "10"
          }
        },
        {
          "from": "receiver",
          "to": "sender",
          "label": "ACKs",
          "kind": "ok",
          "note": "Every ACK grows cwnd, so it doubles each RTT."
        },
        {
          "from": "sender",
          "to": "graph",
          "label": "20 → 40 → 80",
          "note": "Exponential growth until ssthresh, then +1 per RTT.",
          "vars": {
            "cwnd": "80"
          }
        },
        {
          "from": "sender",
          "to": "router",
          "label": "cwnd 90: too fast",
          "kind": "warn",
          "note": "The bottleneck queue overflows.",
          "vars": {
            "cwnd": "90 (too fast)"
          }
        },
        {
          "at": "router",
          "label": "drop",
          "kind": "err",
          "note": "A packet is lost.",
          "vars": {
            "Lost": "1 packet"
          }
        },
        {
          "from": "receiver",
          "to": "sender",
          "label": "3 dup ACKs",
          "note": "Loss is detected."
        },
        {
          "from": "sender",
          "to": "graph",
          "label": "cwnd 90 → 45",
          "kind": "warn",
          "note": "Multiplicative decrease halves the window, then linear growth resumes: the sawtooth.",
          "vars": {
            "cwnd": "45"
          }
        }
      ]
    },
    {
      "name": "Flow control",
      "steps": [
        {
          "from": "sender",
          "to": "receiver",
          "label": "data",
          "note": "The network is fine, but the receiving app is slow."
        },
        {
          "from": "app",
          "to": "receiver",
          "label": "not reading",
          "kind": "warn",
          "note": "The receive buffer fills.",
          "vars": {
            "Buffer": "filling"
          }
        },
        {
          "from": "receiver",
          "to": "sender",
          "label": "ACK, rwnd = 0",
          "kind": "err",
          "note": "Zero window: the sender must stop.",
          "vars": {
            "rwnd": "0 (stop)"
          }
        },
        {
          "from": "sender",
          "to": "receiver",
          "label": "window probe",
          "note": "Periodic probes check whether space opened."
        },
        {
          "from": "app",
          "to": "receiver",
          "label": "reads 32 KB",
          "note": "The app catches up.",
          "vars": {
            "App_read": "32 KB"
          }
        },
        {
          "from": "receiver",
          "to": "sender",
          "label": "rwnd = 32 KB",
          "kind": "ok",
          "note": "Sending resumes.",
          "vars": {
            "rwnd": "32 KB (resume)"
          }
        }
      ]
    }
  ]
};
