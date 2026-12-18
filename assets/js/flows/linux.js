FLOWS["linux"] = {
  "title": "Unix pipeline: log → top IPs",
  "nodes": [
    {
      "id": "log",
      "label": "access.log",
      "sub": "1M lines",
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
      "name": "Pipe stream",
      "steps": [
        {
          "from": "log",
          "to": "gr",
          "label": "stream lines",
          "note": "Streams line-by-line without loading the whole file into RAM."
        },
        {
          "from": "gr",
          "to": "aw",
          "label": "500s only",
          "note": "Extracts column 1 (client IP)."
        },
        {
          "from": "aw",
          "to": "sr",
          "label": "top 5 IPs",
          "kind": "ok",
          "note": "Sorts, counts duplicates, and reveals the offending IP."
        }
      ]
    }
  ]
};
