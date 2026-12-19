FLOWS["docker/networking"] = {
  "title": "Reaching order-service from a browser, and order-service reaching MySQL",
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
  "scenarios": [
    {
      "name": "Inbound",
      "steps": [
        {
          "from": "browser",
          "to": "host",
          "label": "GET localhost:8080/orders",
          "note": "The request hits the host's published port.",
          "vars": {
            "Path": "browser to host"
          }
        },
        {
          "from": "host",
          "to": "orders",
          "label": "NAT to container port",
          "note": "-p 8080:8080 created this rule.",
          "kind": "ok"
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
          "note": "User defined networks give DNS by container name.",
          "vars": {
            "db_ip": "-"
          }
        },
        {
          "from": "dns",
          "to": "orders",
          "label": "172.18.0.2",
          "note": "IPs can change, names stay stable.",
          "vars": {
            "db_ip": "172.18.0.2"
          }
        },
        {
          "from": "orders",
          "to": "db",
          "label": "jdbc:mysql://db:3306",
          "note": "Private network traffic. The DB port is not exposed to the internet.",
          "kind": "ok"
        },
        {
          "at": "orders",
          "label": "using localhost:3306 instead?",
          "note": "Inside a container, localhost is the container itself: connection refused. A very common first bug.",
          "kind": "err"
        }
      ]
    }
  ]
};
