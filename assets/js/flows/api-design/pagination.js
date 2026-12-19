FLOWS["api-design/pagination"] = {
  "title": "Scrolling Ravi's 400 past orders without slowing down",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "infinite scroll",
      "icon": "📱",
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
          "label": "GET /orders?after=48100&limit=20",
          "note": "The app sends the cursor it got from the last page.",
          "vars": {
            "Page_size": "20",
            "Cursor": "48100"
          }
        },
        {
          "from": "api",
          "to": "db",
          "label": "index seek < 48100",
          "note": "The index jumps straight there and reads 21 rows (one extra tells if there is a next page)."
        },
        {
          "from": "api",
          "to": "c",
          "label": "20 orders + nextCursor 47990",
          "note": "Same speed on page 1 or page 20, unlike OFFSET which gets slower the further you scroll.",
          "kind": "ok",
          "vars": {
            "Cursor": "47990"
          }
        }
      ]
    }
  ]
};
