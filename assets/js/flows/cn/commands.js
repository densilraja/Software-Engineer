FLOWS["cn/commands"] = {
  "title": "Order-service can't connect to its database: test each layer",
  "nodes": [
    {
      "id": "app",
      "label": "App host",
      "sub": "your shell",
      "icon": "⌨️",
      "x": 110,
      "y": 250
    },
    {
      "id": "dns",
      "label": "DNS",
      "sub": "dig +short db.internal",
      "icon": "📖",
      "w": 190,
      "x": 400,
      "y": 70
    },
    {
      "id": "route",
      "label": "Route / ICMP",
      "sub": "ping · traceroute",
      "icon": "🛣️",
      "w": 170,
      "x": 400,
      "y": 200
    },
    {
      "id": "port",
      "label": "TCP port",
      "sub": "nc -zv db 5432",
      "icon": "🚪",
      "w": 170,
      "x": 400,
      "y": 330
    },
    {
      "id": "tls",
      "label": "TLS / HTTP",
      "sub": "openssl s_client · curl -v",
      "icon": "🔐",
      "w": 210,
      "x": 400,
      "y": 460
    },
    {
      "id": "db",
      "label": "db.internal:5432",
      "icon": "🗄️",
      "x": 840,
      "y": 250,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Layer by layer",
      "steps": [
        {
          "from": "app",
          "to": "dns",
          "label": "resolves to 10.0.11.20",
          "kind": "ok",
          "note": "Name resolution works.",
          "vars": {
            "DNS": "ok (10.0.11.20)"
          }
        },
        {
          "from": "app",
          "to": "route",
          "label": "ping blocked (normal in AWS)",
          "kind": "warn",
          "note": "ICMP is often filtered; don't stop here.",
          "vars": {
            "Ping": "blocked (normal)"
          }
        },
        {
          "from": "app",
          "to": "port",
          "label": "nc -zv → timed out",
          "kind": "err",
          "note": "Timeout = packets dropped: security group / NACL / route.",
          "vars": {
            "Port_5432": "timed out"
          }
        },
        {
          "from": "port",
          "to": "db",
          "label": "fix SG: allow 5432 from app-sg",
          "kind": "ok",
          "note": "After the fix: 'succeeded'.",
          "vars": {
            "Port_5432": "succeeded"
          }
        },
        {
          "from": "app",
          "to": "tls",
          "label": "psql sslmode=require / curl -v",
          "kind": "ok",
          "note": "Finally verify TLS and the application protocol.",
          "vars": {
            "TLS": "ok",
            "Orders": "flowing again"
          }
        }
      ]
    }
  ]
};
