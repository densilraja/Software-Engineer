FLOWS["api-design/pagination"] = {
  "title": "Cursor pagination query",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "after=100",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "api",
      "label": "API",
      "sub": "decode cursor",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "DB Index",
      "sub": "WHERE id < 100",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Next page",
      "steps": [
        {
          "from": "c",
          "to": "api",
          "label": "GET ?after=100&limit=20",
          "note": "Client passes opaque cursor from previous page."
        },
        {
          "from": "api",
          "to": "db",
          "label": "index seek < 100",
          "kind": "ok",
          "note": "B+ tree jumps directly to 100 and reads 21 rows (to compute hasNext)."
        },
        {
          "from": "api",
          "to": "c",
          "label": "20 items + nextCursor",
          "kind": "ok",
          "note": "Constant speed whether on page 1 or page 10,000."
        }
      ]
    }
  ]
};
