FLOWS["linux/networking-commands"] = {
  "title": "Step-by-step connection triage",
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
          "label": "IP OK",
          "note": "Confirm hostname resolves to the expected IP."
        },
        {
          "from": "tcp",
          "to": "http",
          "label": "port 443 OK",
          "note": "Confirm firewall/security group allows TCP."
        },
        {
          "from": "http",
          "to": "ss",
          "label": "200 OK",
          "kind": "ok",
          "note": "Verify TLS cert and HTTP status code."
        }
      ]
    }
  ]
};
