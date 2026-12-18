FLOWS["elasticsearch/query-dsl"] = {
  "title": "bool query: must, filter, should, plus aggregations",
  "nodes": [
    {
      "id": "ui",
      "label": "Search page",
      "sub": "q + filters",
      "icon": "🖥️",
      "x": 100,
      "y": 260,
      "w": 130
    },
    {
      "id": "bool",
      "label": "bool query",
      "sub": "combines clauses",
      "icon": "🧮",
      "x": 340,
      "y": 260,
      "w": 150
    },
    {
      "id": "must",
      "label": "must: match",
      "sub": "scored",
      "icon": "🎯",
      "x": 600,
      "y": 80
    },
    {
      "id": "filter",
      "label": "filter: term/range",
      "sub": "cached, no score",
      "icon": "🧹",
      "x": 600,
      "y": 260,
      "w": 170
    },
    {
      "id": "aggs",
      "label": "aggregations",
      "sub": "facets",
      "icon": "📊",
      "x": 600,
      "y": 440
    },
    {
      "id": "out",
      "label": "Response",
      "sub": "hits + facets",
      "icon": "📦",
      "x": 880,
      "y": 260,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Shop search",
      "steps": [
        {
          "from": "ui",
          "to": "bool",
          "label": "\"running shoes\", Nike, < ₹5000",
          "note": "The UI sends free text and filters."
        },
        {
          "from": "bool",
          "to": "must",
          "label": "match title",
          "note": "Full-text clauses go in must (or should) and affect the score."
        },
        {
          "from": "bool",
          "to": "filter",
          "label": "brand=Nike, price<5000",
          "note": "Yes/no conditions go in filter: faster, cacheable and not scored."
        },
        {
          "from": "bool",
          "to": "aggs",
          "label": "terms: brand, range: price",
          "note": "Aggregations compute facet counts over the matching documents in the same request."
        },
        {
          "from": "must",
          "to": "out",
          "label": "top hits by _score",
          "kind": "ok",
          "note": "Hits come back sorted by relevance."
        },
        {
          "from": "aggs",
          "to": "out",
          "label": "brand counts",
          "kind": "ok",
          "note": "The facet sidebar shows counts like Nike (120), Puma (85)."
        }
      ]
    }
  ]
};
