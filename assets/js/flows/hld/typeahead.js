FLOWS["hld/typeahead"] = {
  "title": "Ravi types \"bir\"",
  "nodes": [
    {
      "id": "app",
      "label": "App",
      "sub": "debounce 150 ms",
      "icon": "📱",
      "x": 120,
      "y": 260
    },
    {
      "id": "cdn",
      "label": "CDN",
      "sub": "hot prefixes",
      "icon": "🌐",
      "x": 340,
      "y": 120
    },
    {
      "id": "svc",
      "label": "Suggest service",
      "sub": "GET /suggest",
      "icon": "🔎",
      "x": 560,
      "y": 260
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "prefix to top 5",
      "icon": "⚡",
      "x": 800,
      "y": 260
    },
    {
      "id": "logs",
      "label": "Search logs",
      "sub": "Kafka",
      "icon": "📨",
      "x": 340,
      "y": 430
    },
    {
      "id": "job",
      "label": "Batch job",
      "sub": "counts + decay",
      "icon": "🧮",
      "x": 560,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Query path",
      "steps": [
        {
          "from": "app",
          "to": "cdn",
          "label": "q=bir",
          "note": "Only \"bir\" is sent; \"b\" and \"bi\" were debounced.",
          "vars": {
            "Typed": "b, bi, bir",
            "Requests": "1"
          }
        },
        {
          "from": "cdn",
          "to": "svc",
          "label": "miss",
          "note": "Not a cached hot prefix in this city."
        },
        {
          "from": "svc",
          "to": "redis",
          "label": "sug:blr:bir",
          "note": "One key lookup.",
          "vars": {
            "Lookup": "2 ms"
          }
        },
        {
          "from": "redis",
          "to": "app",
          "label": "5 suggestions",
          "note": "biryani, biryani near me, birthday cake...",
          "kind": "ok",
          "vars": {
            "Top": "biryani (98,213 searches)"
          }
        }
      ]
    },
    {
      "name": "Data path",
      "steps": [
        {
          "from": "logs",
          "to": "job",
          "label": "every 15 min",
          "note": "Searches are counted per city with time decay.",
          "vars": {
            "Window": "last 7 days"
          }
        },
        {
          "from": "job",
          "to": "redis",
          "label": "new snapshot",
          "note": "Prefix lists written under a new version, then swapped.",
          "vars": {
            "Version": "v812"
          },
          "code": "TrieNode n = root;\nfor (char c : prefix.toCharArray()) {\n    n = n.next.get(c);\n    if (n == null) return List.of();\n}\nreturn n.top;   // already the top 5",
          "lang": "java"
        }
      ]
    }
  ]
};
