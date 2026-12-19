FLOWS["cn/arp-dhcp-nat"] = {
  "title": "Ravi's laptop joins home Wi-Fi and reaches the food app",
  "nodes": [
    {
      "id": "laptop",
      "label": "Laptop",
      "sub": "no IP yet",
      "icon": "💻",
      "x": 110,
      "y": 250
    },
    {
      "id": "dhcp",
      "label": "DHCP server",
      "sub": "in home router",
      "icon": "📋",
      "w": 160,
      "x": 400,
      "y": 80
    },
    {
      "id": "router",
      "label": "Router 192.168.1.1",
      "sub": "MAC a4:2b…",
      "icon": "📡",
      "w": 180,
      "x": 400,
      "y": 420
    },
    {
      "id": "nat",
      "label": "NAT table",
      "sub": "public 49.37.10.5",
      "icon": "🔁",
      "w": 160,
      "x": 680,
      "y": 420
    },
    {
      "id": "web",
      "label": "Web server",
      "sub": "142.250.1.1:443",
      "icon": "🌍",
      "w": 170,
      "x": 880,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "DHCP",
      "steps": [
        {
          "from": "laptop",
          "to": "dhcp",
          "label": "DISCOVER (broadcast)",
          "note": "The laptop has no address, so it broadcasts."
        },
        {
          "from": "dhcp",
          "to": "laptop",
          "label": "OFFER 192.168.1.23",
          "note": "Includes mask, gateway, DNS servers and lease time.",
          "vars": {
            "Offered": "192.168.1.23"
          }
        },
        {
          "from": "laptop",
          "to": "dhcp",
          "label": "REQUEST .23",
          "note": "The client accepts the offer."
        },
        {
          "from": "dhcp",
          "to": "laptop",
          "label": "ACK (lease 24 h)",
          "kind": "ok",
          "note": "The laptop configures its interface.",
          "vars": {
            "Laptop_IP": "192.168.1.23 (24h)"
          }
        }
      ]
    },
    {
      "name": "ARP",
      "steps": [
        {
          "at": "laptop",
          "label": "send to 142.250.1.1 → via gateway",
          "note": "The destination is outside the LAN, so the frame must go to the gateway's MAC.",
          "vars": {
            "Next_hop": "gateway 192.168.1.1"
          }
        },
        {
          "from": "laptop",
          "to": "router",
          "label": "who has 192.168.1.1? (broadcast)",
          "note": "The ARP cache is empty."
        },
        {
          "from": "router",
          "to": "laptop",
          "label": "192.168.1.1 is at a4:2b:b0:11:22:33",
          "kind": "ok",
          "note": "Cached in the ARP table for a few minutes.",
          "vars": {
            "Gateway_MAC": "a4:2b:b0:11:22:33"
          }
        }
      ]
    },
    {
      "name": "NAT",
      "steps": [
        {
          "from": "laptop",
          "to": "router",
          "label": "src 192.168.1.23:51544",
          "note": "Private source address.",
          "vars": {
            "Source": "192.168.1.23:51544"
          }
        },
        {
          "from": "router",
          "to": "nat",
          "label": "map → 49.37.10.5:62001",
          "note": "PAT picks a free public port and records the mapping.",
          "vars": {
            "Mapped_to": "49.37.10.5:62001"
          }
        },
        {
          "from": "nat",
          "to": "web",
          "label": "src 49.37.10.5:62001",
          "kind": "ok",
          "note": "The server only sees the public address.",
          "vars": {
            "Server_sees": "49.37.10.5"
          }
        },
        {
          "from": "web",
          "to": "nat",
          "label": "reply to :62001",
          "note": "The response comes back to the public port."
        },
        {
          "from": "nat",
          "to": "laptop",
          "label": "→ 192.168.1.23:51544",
          "kind": "ok",
          "note": "The router translates back.",
          "vars": {
            "Reply_to": "192.168.1.23:51544"
          }
        }
      ]
    }
  ]
};
