FLOWS["cn/tcp-handshake"] = {
  "title": "Handshake, a lost segment, and closing the connection",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "port 51544",
      "icon": "💻",
      "w": 160,
      "x": 140,
      "y": 250
    },
    {
      "id": "net",
      "label": "Network",
      "sub": "may drop packets",
      "icon": "☁️",
      "w": 160,
      "x": 500,
      "y": 250
    },
    {
      "id": "server",
      "label": "Server",
      "sub": "LISTEN :443",
      "icon": "🖥️",
      "w": 160,
      "x": 860,
      "y": 250
    },
    {
      "id": "cstate",
      "label": "Client state",
      "sub": "SYN_SENT → ESTABLISHED",
      "icon": "📍",
      "w": 220,
      "x": 140,
      "y": 440
    },
    {
      "id": "sstate",
      "label": "Server state",
      "sub": "SYN_RECV → ESTABLISHED",
      "icon": "📍",
      "w": 220,
      "x": 860,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "3-way handshake",
      "steps": [
        {
          "from": "client",
          "to": "server",
          "label": "SYN seq=1000",
          "note": "The client picks a random initial sequence number and advertises MSS/window scaling.",
          "vars": {
            "Client": "SYN_SENT"
          }
        },
        {
          "from": "server",
          "to": "client",
          "label": "SYN-ACK seq=5000 ack=1001",
          "note": "The server acknowledges and sends its own ISN.",
          "vars": {
            "Server": "SYN_RCVD"
          }
        },
        {
          "from": "client",
          "to": "server",
          "label": "ACK ack=5001",
          "kind": "ok",
          "note": "Both sides are ESTABLISHED after one round trip.",
          "vars": {
            "Both": "ESTABLISHED"
          }
        },
        {
          "from": "client",
          "to": "server",
          "label": "data seq=1001 (500 B)",
          "note": "Application data can now flow (TLS handshake would start here)."
        },
        {
          "from": "server",
          "to": "client",
          "label": "ACK 1501",
          "kind": "ok",
          "note": "Cumulative ACK: all bytes up to 1500 received.",
          "vars": {
            "Acked": "up to byte 1500"
          }
        }
      ]
    },
    {
      "name": "Loss & retransmit",
      "steps": [
        {
          "from": "client",
          "to": "net",
          "label": "seq=1501 (500 B)",
          "note": "This segment is dropped by a congested router."
        },
        {
          "at": "net",
          "label": "dropped",
          "kind": "err",
          "note": "The server never sees bytes 1501–2000.",
          "vars": {
            "Missing": "1501 to 2000"
          }
        },
        {
          "from": "client",
          "to": "server",
          "label": "seq=2001 (500 B)",
          "note": "The next segment arrives out of order."
        },
        {
          "from": "server",
          "to": "client",
          "label": "dup ACK 1501 ×3",
          "kind": "warn",
          "note": "The server keeps asking for 1501.",
          "vars": {
            "Dup_ACKs": "3"
          }
        },
        {
          "from": "client",
          "to": "server",
          "label": "fast retransmit seq=1501",
          "kind": "ok",
          "note": "Three duplicate ACKs trigger retransmission before the timer expires."
        },
        {
          "from": "server",
          "to": "client",
          "label": "ACK 2501",
          "kind": "ok",
          "note": "The gap is filled; the stream is delivered in order to the app.",
          "vars": {
            "Acked": "up to byte 2500"
          }
        }
      ]
    },
    {
      "name": "Teardown",
      "steps": [
        {
          "from": "client",
          "to": "server",
          "label": "FIN",
          "note": "The client is done sending (active close)."
        },
        {
          "from": "server",
          "to": "client",
          "label": "ACK",
          "note": "The server enters CLOSE_WAIT until its app calls close().",
          "vars": {
            "Server": "CLOSE_WAIT"
          }
        },
        {
          "from": "server",
          "to": "client",
          "label": "FIN",
          "note": "The server app closes its side."
        },
        {
          "from": "client",
          "to": "server",
          "label": "ACK",
          "kind": "ok",
          "note": "The server is CLOSED.",
          "vars": {
            "Server": "CLOSED"
          }
        },
        {
          "at": "cstate",
          "label": "TIME_WAIT 60 s",
          "kind": "warn",
          "note": "The active closer waits 2×MSL before reusing the port pair.",
          "vars": {
            "Client": "TIME_WAIT 60s"
          }
        }
      ]
    }
  ]
};
