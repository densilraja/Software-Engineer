FLOWS["linux"] = {
  "title": "9:05 PM: who is causing all the 500 errors on the order API?",
  "nodes": [
    {
      "id": "log",
      "label": "access.log",
      "sub": "nginx, 2 GB",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 120,
      "y": 260
    },
    {
      "id": "gr",
      "label": "grep ' 500 '",
      "sub": "filter errors",
      "icon": "🔍",
      "w": 152,
      "h": 62,
      "x": 370,
      "y": 260
    },
    {
      "id": "aw",
      "label": "awk '{print $1}'",
      "sub": "extract IP",
      "icon": "✂️",
      "w": 152,
      "h": 62,
      "x": 620,
      "y": 260
    },
    {
      "id": "sr",
      "label": "sort | uniq -c",
      "sub": "count & rank",
      "icon": "📊",
      "w": 152,
      "h": 62,
      "x": 870,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Find the top offender",
      "steps": [
        {
          "from": "log",
          "to": "gr",
          "label": "stream lines",
          "note": "On the order-service server, grep reads the 2 GB log line by line, without loading it into memory.",
          "vars": {
            "Lines": "8.2 million",
            "Matches": "-"
          }
        },
        {
          "from": "gr",
          "to": "aw",
          "label": "only 500 errors",
          "note": "grep ' 500 ' keeps 41,000 lines; awk prints just the client IP column.",
          "vars": {
            "Matches": "41,000"
          }
        },
        {
          "from": "aw",
          "to": "sr",
          "label": "sort, uniq -c, sort -rn, head -5",
          "note": "One IP made 38,000 of them. It is a broken partner integration in a retry loop.",
          "kind": "ok",
          "vars": {
            "Top_IP": "203.0.113.7 (38,000)"
          },
          "code": "grep ' 500 ' /var/log/nginx/access.log | awk '{print $1}' | sort | uniq -c | sort -rn | head -5",
          "lang": "bash"
        }
      ]
    }
  ]
};
