FLOWS["elasticsearch/mappings-analyzers"] = {
  "title": "text vs keyword, and how analyzers shape matches",
  "nodes": [
    {
      "id": "json",
      "label": "Product JSON",
      "sub": "title, brand, price",
      "icon": "📄",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "map",
      "label": "Mapping",
      "sub": "field types",
      "icon": "🗺️",
      "x": 360,
      "y": 260,
      "w": 140
    },
    {
      "id": "text",
      "label": "title: text",
      "sub": "analyzed",
      "icon": "📝",
      "x": 620,
      "y": 110,
      "w": 150
    },
    {
      "id": "kw",
      "label": "brand: keyword",
      "sub": "exact value",
      "icon": "🏷️",
      "x": 620,
      "y": 260,
      "w": 150
    },
    {
      "id": "num",
      "label": "price: scaled_float",
      "sub": "range queries",
      "icon": "🔢",
      "x": 620,
      "y": 410,
      "w": 170
    },
    {
      "id": "search",
      "label": "Queries",
      "sub": "match / term / range",
      "icon": "🔎",
      "x": 880,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Explicit mapping",
      "steps": [
        {
          "from": "json",
          "to": "map",
          "label": "PUT products",
          "note": "Define field types up front instead of trusting dynamic mapping."
        },
        {
          "from": "map",
          "to": "text",
          "label": "english analyzer",
          "note": "Text fields are split into words and stemmed for full-text search."
        },
        {
          "from": "map",
          "to": "kw",
          "label": "not analyzed",
          "note": "Keyword fields store the whole value: perfect for filters, sorting and aggregations."
        },
        {
          "from": "map",
          "to": "num",
          "label": "numeric",
          "note": "Numbers and dates support ranges and sorting."
        },
        {
          "from": "search",
          "to": "text",
          "label": "match: \"running shoe\"",
          "kind": "ok",
          "note": "match analyzes the query, so 'shoe' finds 'Shoes'."
        },
        {
          "from": "search",
          "to": "kw",
          "label": "term: \"Nike\"",
          "kind": "ok",
          "note": "term looks for the exact value, case included."
        }
      ]
    },
    {
      "name": "Wrong field type",
      "steps": [
        {
          "from": "search",
          "to": "text",
          "label": "term: \"Running Shoes\"",
          "kind": "err",
          "note": "A term query on a text field finds nothing: the index only has lowercase single words."
        }
      ]
    }
  ]
};
