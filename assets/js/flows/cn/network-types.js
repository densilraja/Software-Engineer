FLOWS["cn/network-types"] = {
  "title": "Ravi orders from his laptop: from the desk to the data centre",
  "nodes": [
    {
      "id": "phone",
      "label": "Phone",
      "sub": "PAN",
      "icon": "📱",
      "x": 120,
      "y": 120
    },
    {
      "id": "laptop",
      "label": "Laptop",
      "sub": "LAN 192.168.1.20",
      "icon": "💻",
      "x": 120,
      "y": 300
    },
    {
      "id": "router",
      "label": "Home router",
      "sub": "LAN to WAN",
      "icon": "📶",
      "x": 360,
      "y": 300
    },
    {
      "id": "isp",
      "label": "ISP",
      "sub": "MAN / metro",
      "icon": "🏙️",
      "x": 600,
      "y": 300
    },
    {
      "id": "net",
      "label": "Internet",
      "sub": "WAN",
      "icon": "🌍",
      "x": 600,
      "y": 120
    },
    {
      "id": "dc",
      "label": "Data centre",
      "sub": "server LAN",
      "icon": "🏢",
      "x": 860,
      "y": 300
    }
  ],
  "scenarios": [
    {
      "name": "Open a website",
      "steps": [
        {
          "from": "phone",
          "to": "laptop",
          "label": "Bluetooth",
          "note": "A PAN: two of your own devices a few metres apart.",
          "kind": "ok",
          "vars": {
            "Network": "PAN (few metres)"
          }
        },
        {
          "from": "laptop",
          "to": "router",
          "label": "Wi-Fi LAN",
          "note": "The laptop talks to the router over the local network. Fast and private.",
          "vars": {
            "Network": "LAN (home)"
          }
        },
        {
          "from": "router",
          "to": "isp",
          "label": "uplink",
          "note": "The router sends traffic that is not for the LAN up to the ISP.",
          "vars": {
            "Network": "ISP uplink"
          }
        },
        {
          "from": "isp",
          "to": "net",
          "label": "WAN",
          "note": "The ISP hands it to the wider internet, a mesh of carrier networks.",
          "vars": {
            "Network": "WAN (internet)"
          }
        },
        {
          "from": "net",
          "to": "dc",
          "label": "arrive",
          "note": "The packet reaches the data centre and enters its own private LAN.",
          "kind": "ok",
          "code": "ip route          # default via 192.168.1.1 = the way out to the WAN\ntraceroute github.com",
          "lang": "bash",
          "vars": {
            "Reached": "food app data centre"
          }
        }
      ]
    }
  ]
};
