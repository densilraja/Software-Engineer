FLOWS["cn/tcp-vs-udp"] = {
  "title": "Same lost packet: the order API (TCP) vs a rider's live video call (UDP)",
  "nodes": [
    {
      "id": "sender",
      "label": "Sender",
      "sub": "packets 1 2 3 4",
      "icon": "📤",
      "w": 160,
      "x": 120,
      "y": 250
    },
    {
      "id": "net",
      "label": "Network",
      "sub": "drops #2",
      "icon": "☁️",
      "x": 450,
      "y": 250
    },
    {
      "id": "tcpr",
      "label": "TCP receiver",
      "sub": "file download",
      "icon": "📥",
      "w": 170,
      "x": 820,
      "y": 110
    },
    {
      "id": "udpr",
      "label": "UDP receiver",
      "sub": "video call",
      "icon": "🎥",
      "w": 170,
      "x": 820,
      "y": 390
    }
  ],
  "scenarios": [
    {
      "name": "TCP",
      "steps": [
        {
          "from": "sender",
          "to": "net",
          "label": "1 2 3 4",
          "note": "Four segments are sent."
        },
        {
          "at": "net",
          "label": "#2 lost",
          "kind": "err",
          "note": "A router drops segment 2.",
          "vars": {
            "Lost": "segment 2"
          }
        },
        {
          "from": "net",
          "to": "tcpr",
          "label": "1, 3, 4",
          "note": "Segments 3 and 4 arrive but are buffered: the app can't see them yet."
        },
        {
          "at": "tcpr",
          "label": "head-of-line blocked",
          "kind": "warn",
          "note": "Delivery must be in order, so the app waits for 2.",
          "vars": {
            "App_waiting": "yes"
          }
        },
        {
          "from": "tcpr",
          "to": "sender",
          "label": "dup ACK 2 ×3",
          "note": "The receiver keeps requesting 2."
        },
        {
          "from": "sender",
          "to": "tcpr",
          "label": "retransmit 2",
          "kind": "ok",
          "note": "Now 1–4 are delivered in order.",
          "vars": {
            "Delivered": "1, 2, 3, 4 in order"
          }
        }
      ]
    },
    {
      "name": "UDP",
      "steps": [
        {
          "from": "sender",
          "to": "net",
          "label": "frames 1 2 3 4",
          "note": "Datagrams are sent with no handshake."
        },
        {
          "at": "net",
          "label": "#2 lost",
          "kind": "err",
          "note": "Same drop.",
          "vars": {
            "Lost": "frame 2"
          }
        },
        {
          "from": "net",
          "to": "udpr",
          "label": "1, 3, 4",
          "note": "Each datagram is delivered to the app as it arrives.",
          "vars": {
            "Delivered": "1, 3, 4"
          }
        },
        {
          "at": "udpr",
          "label": "conceal glitch, play on",
          "kind": "ok",
          "note": "Frame 2 would be late anyway.",
          "vars": {
            "Call": "keeps playing"
          }
        }
      ]
    }
  ]
};
