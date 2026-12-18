FLOWS["elasticsearch/inverted-index"] = {
  "title": "Text → tokens → inverted index → fast lookups",
  "nodes": [
    {
      "id": "doc",
      "label": "Documents",
      "sub": "3 product titles",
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
          "label": "\"Nike Running Shoes\"",
          "note": "Each text field goes through an analyzer."
        },
        {
          "from": "an",
          "to": "idx",
          "label": "nike, running, shoes",
          "note": "Tokens are lowercased (and optionally stemmed: running → run) and stored with the ids of documents that contain them."
        },
        {
          "from": "q",
          "to": "an",
          "label": "same analyzer",
          "note": "The query text is analyzed the same way."
        },
        {
          "from": "an",
          "to": "idx",
          "label": "look up running, shoes",
          "note": "Each term is a direct lookup in a sorted dictionary, not a scan of every document."
        },
        {
          "from": "idx",
          "to": "res",
          "label": "intersect + score (BM25)",
          "kind": "ok",
          "note": "Matching doc ids are combined and ranked by relevance."
        }
      ]
    },
    {
      "name": "Why SQL LIKE is slow",
      "steps": [
        {
          "from": "q",
          "to": "doc",
          "label": "LIKE '%shoes%'",
          "kind": "err",
          "note": "A leading wildcard can't use a B-tree index, so the database scans every row and can't rank by relevance."
        }
      ]
    }
  ]
};
