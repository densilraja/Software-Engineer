FLOWS["nginx/server-blocks"] = {
  "title": "Picking the rule",
  "nodes": [
    {
      "id": "req",
      "label": "Request",
      "sub": "Host admin, /assets/a.js",
      "icon": "📨",
      "x": 120,
      "y": 260
    },
    {
      "id": "srv",
      "label": "server_name",
      "sub": "match host",
      "icon": "🏷️",
      "x": 360,
      "y": 260
    },
    {
      "id": "exact",
      "label": "= /health",
      "sub": "exact",
      "icon": "🎯",
      "x": 620,
      "y": 100
    },
    {
      "id": "pre",
      "label": "^~ /assets/",
      "sub": "prefix stop",
      "icon": "📁",
      "x": 620,
      "y": 260
    },
    {
      "id": "rx",
      "label": "~ regex",
      "sub": "in order",
      "icon": "🔍",
      "x": 620,
      "y": 420
    },
    {
      "id": "file",
      "label": "Static file",
      "sub": "expires 30d",
      "icon": "📄",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Match /assets/a.js",
      "steps": [
        {
          "from": "req",
          "to": "srv",
          "label": "Host header",
          "note": "nginx picks the server block whose server_name matches.",
          "vars": {
            "Server": "shop.example"
          }
        },
        {
          "from": "srv",
          "to": "exact",
          "label": "not /health",
          "note": "No exact match.",
          "vars": {
            "Exact_match": "no"
          }
        },
        {
          "from": "srv",
          "to": "pre",
          "label": "longest prefix ^~",
          "note": "/assets/ matches with ^~, so regex rules are skipped.",
          "kind": "ok",
          "vars": {
            "Matched": "^~ /assets/"
          }
        },
        {
          "from": "pre",
          "to": "file",
          "label": "served with cache header",
          "note": "The file is returned with a 30 day expiry.",
          "kind": "ok",
          "code": "curl -I -H 'Host: shop.example.com' http://SERVER_IP/assets/a.js",
          "lang": "bash",
          "vars": {
            "Cache": "30 days"
          }
        }
      ]
    }
  ]
};
