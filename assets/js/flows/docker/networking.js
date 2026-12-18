FLOWS["docker/networking"] = {
  "title": "Port publishing from outside and DNS between containers",
  "nodes": [
    {
      "id": "browser",
      "label": "Browser",
      "sub": "host:8080",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 250
    },
    {
      "id": "host",
      "label": "Host iptables",
      "sub": "DNAT 8080 → 172.18.0.3:8080",
      "icon": "🧱",
      "w": 230,
      "x": 360,
      "y": 250
    },
    {
      "id": "orders",
      "label": "orders container",
      "sub": "172.18.0.3",
      "icon": "🛒",
      "w": 180,
      "x": 680,
      "y": 120
    },
    {
      "id": "dns",
      "label": "Embedded DNS",
      "sub": "127.0.0.11",
      "icon": "📇",
      "w": 160,
      "x": 680,
      "y": 450
    },
    {
      "id": "db",
      "label": "db container",
      "sub": "172.18.0.2 (not published)",
      "icon": "🐘",
      "w": 210,
      "x": 890,
      "y": 300
    }
  ],
  "groups": [
    {
      "label": "user-defined bridge network: shop (172.18.0.0/16)",
      "x": 570,
      "y": 50,
      "w": 425,
      "h": 465
    }
  ],
  "scenarios": [
    {
      "name": "Inbound",
      "steps": [
        {
          "from": "browser",
          "to": "host",
          "label": "GET localhost:8080",
          "note": "The request hits the host's published port."
        },
        {
          "from": "host",
          "to": "orders",
          "label": "NAT to container port",
          "kind": "ok",
          "note": "-p 8080:8080 created this rule."
        }
      ]
    },
    {
      "name": "Container to container",
      "steps": [
        {
          "from": "orders",
          "to": "dns",
          "label": "resolve \"db\"",
          "note": "User-defined networks provide DNS by container name."
        },
        {
          "from": "dns",
          "to": "orders",
          "label": "172.18.0.2",
          "note": "IPs can change; names stay stable."
        },
        {
          "from": "orders",
          "to": "db",
          "label": "jdbc:postgresql://db:5432",
          "kind": "ok",
          "note": "Direct traffic on the private network; the DB port isn't exposed to the host."
        },
        {
          "at": "orders",
          "label": "using localhost:5432 instead?",
          "kind": "err",
          "note": "That points at the orders container itself: connection refused."
        }
      ]
    }
  ]
};
