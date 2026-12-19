FLOWS["linux/networking-commands"] = {
  "title": "\"Payment API is unreachable\": checking layer by layer",
  "nodes": [
    {
      "id": "dns",
      "label": "1. dig",
      "sub": "DNS resolves?",
      "icon": "🌍",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "tcp",
      "label": "2. nc -zv",
      "sub": "port open?",
      "icon": "🔌",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "http",
      "label": "3. curl -v",
      "sub": "TLS + HTTP?",
      "icon": "📨",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "ss",
      "label": "4. ss -tulpn",
      "sub": "listening?",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Triage",
      "steps": [
        {
          "from": "dns",
          "to": "tcp",
          "label": "dig api.paygateway.in, IP OK",
          "note": "The name resolves to the right IP, so DNS is fine.",
          "vars": {
            "DNS": "ok",
            "TCP": "-",
            "HTTP": "-"
          }
        },
        {
          "from": "tcp",
          "to": "http",
          "label": "nc -zv ip 443, open",
          "note": "The port answers, so the firewall and security group are fine.",
          "vars": {
            "TCP": "ok"
          }
        },
        {
          "from": "http",
          "to": "ss",
          "label": "curl -v, 200 OK",
          "note": "TLS and HTTP work from the server. The problem is in the app's config (wrong URL), found in 3 minutes.",
          "kind": "ok",
          "vars": {
            "HTTP": "200"
          }
        }
      ]
    }
  ]
};
