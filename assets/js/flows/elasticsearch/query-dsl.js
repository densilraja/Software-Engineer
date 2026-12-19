FLOWS["elasticsearch/query-dsl"] = {
  "title": "Ravi's search: biryani, veg only, under ₹300, with facets",
  "nodes": [
    {
      "id": "ui",
      "label": "Search screen",
      "sub": "food app",
      "icon": "📱",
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
      "name": "Food search",
      "steps": [
        {
          "from": "ui",
          "to": "bool",
          "label": "\"biryani\", veg, under ₹300",
          "note": "Free text plus filters from the chips Ravi tapped.",
          "vars": {
            "Text": "biryani",
            "Filters": "veg, <₹300"
          }
        },
        {
          "from": "bool",
          "to": "must",
          "label": "match name",
          "note": "Free text goes in must and affects the score."
        },
        {
          "from": "bool",
          "to": "filter",
          "label": "veg=true, price<300",
          "note": "Yes or no conditions go in filter: cached and not scored."
        },
        {
          "from": "bool",
          "to": "aggs",
          "label": "terms: cuisine, range: price",
          "note": "Counts for the sidebar."
        },
        {
          "from": "must",
          "to": "out",
          "label": "top hits by score",
          "note": "86 dishes, best match first.",
          "vars": {
            "Hits": "86"
          }
        },
        {
          "from": "aggs",
          "to": "out",
          "label": "Hyderabadi (40), Lucknowi (22)",
          "note": "The facet chips show counts.",
          "kind": "ok"
        }
      ]
    }
  ]
};
