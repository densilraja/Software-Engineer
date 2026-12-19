FLOWS["elasticsearch/mappings-analyzers"] = {
  "title": "Dish name is text, cuisine is keyword",
  "nodes": [
    {
      "id": "json",
      "label": "Dish JSON",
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
      "label": "name: text",
      "sub": "full text",
      "icon": "📝",
      "x": 620,
      "y": 110,
      "w": 150
    },
    {
      "id": "kw",
      "label": "cuisine: keyword",
      "sub": "exact",
      "icon": "🏷️",
      "x": 620,
      "y": 260,
      "w": 150
    },
    {
      "id": "num",
      "label": "price: scaled_float",
      "sub": "ranges",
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
          "label": "PUT dishes with mapping",
          "note": "Define types up front instead of letting Elasticsearch guess.",
          "vars": {
            "name": "text",
            "cuisine": "keyword"
          }
        },
        {
          "from": "map",
          "to": "text",
          "label": "english analyzer",
          "note": "\"Biryanis\" and \"biryani\" match each other."
        },
        {
          "from": "map",
          "to": "kw",
          "label": "not analyzed",
          "note": "\"North Indian\" is kept as one exact value for filters and facets."
        },
        {
          "from": "map",
          "to": "num",
          "label": "numeric",
          "note": "Price supports \"under ₹300\" filters and sorting."
        },
        {
          "from": "search",
          "to": "text",
          "label": "match: \"veg biryanis\"",
          "note": "match analyzes the query, so it finds Veg Biryani.",
          "kind": "ok"
        },
        {
          "from": "search",
          "to": "kw",
          "label": "term: \"North Indian\"",
          "note": "term looks for the exact value."
        }
      ]
    },
    {
      "name": "Wrong field type",
      "steps": [
        {
          "from": "search",
          "to": "text",
          "label": "term: \"Veg Biryani\"",
          "note": "term on a text field finds nothing, because the index only has \"veg\" and \"biryani\". Use match.",
          "kind": "err"
        }
      ]
    }
  ]
};
