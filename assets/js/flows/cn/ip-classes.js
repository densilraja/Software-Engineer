FLOWS["cn/ip-classes"] = {
  "title": "Reading an address",
  "nodes": [
    {
      "id": "ip",
      "label": "10.0.1.25",
      "sub": "IPv4 address",
      "icon": "🔢",
      "x": 120,
      "y": 260
    },
    {
      "id": "octet",
      "label": "First octet",
      "sub": "10",
      "icon": "1️⃣",
      "x": 340,
      "y": 120
    },
    {
      "id": "cls",
      "label": "Class A",
      "sub": "1 to 126",
      "icon": "🅰️",
      "x": 580,
      "y": 120
    },
    {
      "id": "priv",
      "label": "Private?",
      "sub": "RFC 1918",
      "icon": "🔒",
      "x": 340,
      "y": 400
    },
    {
      "id": "nat",
      "label": "NAT gateway",
      "sub": "to public IP",
      "icon": "🔁",
      "x": 580,
      "y": 400
    },
    {
      "id": "net",
      "label": "Internet",
      "sub": "public only",
      "icon": "🌍",
      "x": 840,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Classify and send",
      "steps": [
        {
          "from": "ip",
          "to": "octet",
          "label": "look at first number",
          "note": "The first octet decides the old class. |"
        },
        {
          "from": "octet",
          "to": "cls",
          "label": "10 means class A",
          "note": "Default mask would be /8, but real networks use CIDR like /24."
        },
        {
          "from": "ip",
          "to": "priv",
          "label": "in 10.0.0.0/8",
          "note": "It falls in a private range, so the internet will not route it."
        },
        {
          "from": "priv",
          "to": "nat",
          "label": "translate",
          "note": "A NAT gateway or home router swaps it for a public IP on the way out."
        },
        {
          "from": "nat",
          "to": "net",
          "label": "public source IP",
          "note": "The server on the internet only sees the public address.",
          "kind": "ok",
          "code": "ipcalc 10.0.1.25/24\ncurl -s ifconfig.me",
          "lang": "bash"
        }
      ]
    }
  ]
};
