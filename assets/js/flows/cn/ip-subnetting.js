FLOWS["cn/ip-subnetting"] = {
  "title": "Same subnet goes direct, other subnets go via the gateway",
  "nodes": [
    {
      "id": "a",
      "label": "Host A",
      "sub": "10.0.1.20/24",
      "icon": "💻",
      "x": 110,
      "y": 120
    },
    {
      "id": "b",
      "label": "Host B",
      "sub": "10.0.1.45/24",
      "icon": "💻",
      "x": 110,
      "y": 380
    },
    {
      "id": "sw1",
      "label": "Switch",
      "sub": "LAN 10.0.1.0/24",
      "icon": "🔀",
      "x": 360,
      "y": 250
    },
    {
      "id": "gw",
      "label": "Router / gateway",
      "sub": "10.0.1.1 | 10.0.2.1",
      "icon": "📡",
      "w": 180,
      "x": 600,
      "y": 250
    },
    {
      "id": "sw2",
      "label": "Switch",
      "sub": "LAN 10.0.2.0/24",
      "icon": "🔀",
      "x": 860,
      "y": 250
    },
    {
      "id": "c",
      "label": "Host C",
      "sub": "10.0.2.30/24",
      "icon": "🖥️",
      "x": 860,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Same subnet",
      "steps": [
        {
          "at": "a",
          "label": "10.0.1.45 AND 255.255.255.0 = 10.0.1.0",
          "note": "A masks the destination with its own mask.",
          "vars": {
            "Network": "10.0.1.0"
          }
        },
        {
          "at": "a",
          "label": "= my network → direct",
          "kind": "ok",
          "note": "Both are in 10.0.1.0/24.",
          "vars": {
            "Route": "direct"
          }
        },
        {
          "from": "a",
          "to": "sw1",
          "label": "frame to B's MAC",
          "note": "A finds B's MAC with ARP and sends on the LAN."
        },
        {
          "from": "sw1",
          "to": "b",
          "label": "delivered",
          "kind": "ok",
          "note": "No router involved.",
          "vars": {
            "Hops": "0 routers"
          }
        }
      ]
    },
    {
      "name": "Different subnet",
      "steps": [
        {
          "at": "a",
          "label": "10.0.2.30 → network 10.0.2.0 ≠ 10.0.1.0",
          "kind": "warn",
          "note": "The destination is outside A's subnet.",
          "vars": {
            "Network": "10.0.2.0 (different)"
          }
        },
        {
          "from": "a",
          "to": "sw1",
          "label": "frame to gateway MAC",
          "note": "A sends the packet to its default gateway 10.0.1.1 (dst IP is still C).",
          "vars": {
            "Next_hop": "gateway 10.0.1.1"
          }
        },
        {
          "from": "sw1",
          "to": "gw",
          "label": "IP packet dst 10.0.2.30",
          "note": "The router checks its routing table: 10.0.2.0/24 is directly connected on its other interface."
        },
        {
          "from": "gw",
          "to": "sw2",
          "label": "new frame to C's MAC",
          "note": "The router rewrites the L2 header."
        },
        {
          "from": "sw2",
          "to": "c",
          "label": "delivered",
          "kind": "ok",
          "note": "Subnetting decides whether a router is needed.",
          "vars": {
            "Hops": "1 router"
          }
        }
      ]
    }
  ]
};
