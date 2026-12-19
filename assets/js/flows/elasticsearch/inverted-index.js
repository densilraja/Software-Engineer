FLOWS["elasticsearch/inverted-index"] = {
  "title": "Why \"chicken biryani\" search is instant on 184,000 dishes",
  "nodes": [
    {
      "id": "doc",
      "label": "Dish names",
      "sub": "184,000 dishes",
      "icon": "📄",
      "x": 110,
      "y": 260,
      "w": 140
    },
    {
      "id": "an",
      "label": "Analyzer",
      "sub": "tokenize + lowercase",
      "icon": "✂️",
      "x": 350,
      "y": 260,
      "w": 160
    },
    {
      "id": "idx",
      "label": "Inverted index",
      "sub": "term → doc ids",
      "icon": "📇",
      "x": 620,
      "y": 260,
      "w": 160
    },
    {
      "id": "q",
      "label": "Query",
      "sub": "\"Running SHOES\"",
      "icon": "🔎",
      "x": 620,
      "y": 450,
      "w": 160
    },
    {
      "id": "res",
      "label": "Results",
      "sub": "docs 1, 3",
      "icon": "✅",
      "x": 880,
      "y": 260,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Build and use the index",
      "steps": [
        {
          "from": "doc",
          "to": "an",
          "label": "\"Hyderabadi Chicken Biryani\"",
          "note": "Each dish name goes through an analyzer.",
          "vars": {
            "Terms": "-"
          }
        },
        {
          "from": "an",
          "to": "idx",
          "label": "hyderabadi, chicken, biryani",
          "note": "Lowercased words are stored with the list of dishes that contain them.",
          "vars": {
            "Terms": "3"
          }
        },
        {
          "from": "q",
          "to": "an",
          "label": "same analyzer",
          "note": "Ravi's search \"Chicken BIRYANI\" is lowercased the same way."
        },
        {
          "from": "an",
          "to": "idx",
          "label": "look up chicken, biryani",
          "note": "Each word is a direct lookup, like the index at the back of a book."
        },
        {
          "from": "idx",
          "to": "res",
          "label": "intersect + score",
          "note": "Dishes with both words come first, ranked by relevance, in about 20 ms.",
          "kind": "ok",
          "vars": {
            "Matches": "2,140",
            "Time": "20 ms"
          }
        }
      ]
    },
    {
      "name": "Why SQL LIKE is slow",
      "steps": [
        {
          "from": "q",
          "to": "doc",
          "label": "WHERE name LIKE '%biryani%'",
          "note": "A leading wildcard cannot use an index, so MySQL scans all 184,000 rows every search.",
          "kind": "err",
          "vars": {
            "Time": "900 ms"
          }
        }
      ]
    }
  ]
};
