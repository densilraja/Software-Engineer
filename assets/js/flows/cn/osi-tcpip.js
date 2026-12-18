FLOWS["cn/osi-tcpip"] = {
  "title": "Encapsulation down the stack, across a router, and back up",
  "nodes": [
    {
      "id": "app",
      "label": "L7 Application",
      "sub": "GET /orders",
      "icon": "🌐",
      "w": 170,
      "x": 110,
      "y": 60
    },
    {
      "id": "tcp",
      "label": "L4 Transport",
      "sub": "+ TCP ports 51544→443",
      "icon": "📦",
      "w": 190,
      "x": 110,
      "y": 180
    },
    {
      "id": "ip",
      "label": "L3 Network",
      "sub": "+ IP 192.168.1.5→13.234.1.10",
      "icon": "🧭",
      "w": 200,
      "x": 110,
      "y": 300
    },
    {
      "id": "eth",
      "label": "L2 Link",
      "sub": "+ MACs, FCS",
      "icon": "🔌",
      "w": 170,
      "x": 110,
      "y": 420
    },
    {
      "id": "router",
      "label": "Router",
      "sub": "reads L3, new L2",
      "icon": "📡",
      "x": 500,
      "y": 420
    },
    {
      "id": "seth",
      "label": "L2 Link",
      "sub": "server NIC",
      "icon": "🔌",
      "w": 170,
      "x": 880,
      "y": 420
    },
    {
      "id": "sip",
      "label": "L3 Network",
      "sub": "is it for me? yes",
      "icon": "🧭",
      "w": 170,
      "x": 880,
      "y": 300
    },
    {
      "id": "stcp",
      "label": "L4 Transport",
      "sub": "port 443 → nginx",
      "icon": "📦",
      "w": 170,
      "x": 880,
      "y": 180
    },
    {
      "id": "sapp",
      "label": "L7 Application",
      "sub": "handles request",
      "icon": "🖥️",
      "w": 170,
      "x": 880,
      "y": 60
    }
  ],
  "groups": [
    {
      "label": "Your laptop",
      "x": 5,
      "y": 15,
      "w": 215,
      "h": 500
    },
    {
      "label": "Server",
      "x": 785,
      "y": 15,
      "w": 210,
      "h": 500
    }
  ],
  "scenarios": [
    {
      "name": "Send",
      "steps": [
        {
          "from": "app",
          "to": "tcp",
          "label": "HTTP message",
          "note": "The browser builds the HTTP request (TLS would encrypt it here)."
        },
        {
          "from": "tcp",
          "to": "ip",
          "label": "segment",
          "note": "TCP adds source/destination ports, sequence numbers and flags."
        },
        {
          "from": "ip",
          "to": "eth",
          "label": "packet",
          "note": "IP adds the source and destination IP addresses and TTL."
        },
        {
          "from": "eth",
          "to": "router",
          "label": "frame → router MAC",
          "note": "Ethernet addresses the default gateway's MAC (found with ARP)."
        },
        {
          "at": "router",
          "label": "strip L2, read dst IP, TTL−1",
          "kind": "warn",
          "note": "The router looks up its routing table and builds a new frame for the next hop."
        },
        {
          "from": "router",
          "to": "seth",
          "label": "frame (new MACs)",
          "note": "After several hops the frame reaches the server's network."
        },
        {
          "from": "seth",
          "to": "sip",
          "label": "packet",
          "note": "Layers are unwrapped in reverse."
        },
        {
          "from": "sip",
          "to": "stcp",
          "label": "segment",
          "note": "TCP reassembles and acknowledges."
        },
        {
          "from": "stcp",
          "to": "sapp",
          "label": "byte stream → HTTP",
          "kind": "ok",
          "note": "The port number selects the process (nginx on 443)."
        }
      ]
    }
  ]
};
