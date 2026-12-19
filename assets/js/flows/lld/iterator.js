FLOWS["lld/iterator"] = {
  "title": "Walking through pages of results without knowing how they are stored",
  "nodes": [
    {
      "id": "client",
      "label": "Report job",
      "sub": "for (Order o : orders)",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260,
      "w": 190
    },
    {
      "id": "iter",
      "label": "PagedIterator",
      "sub": "hasNext() / next()",
      "icon": "🔁",
      "x": 450,
      "y": 260,
      "w": 180
    },
    {
      "id": "api",
      "label": "Orders API",
      "sub": "GET ?page=n&size=100",
      "icon": "🌐",
      "x": 800,
      "y": 140,
      "w": 190
    },
    {
      "id": "buf",
      "label": "Current page",
      "sub": "buffer of 100",
      "icon": "📄",
      "x": 800,
      "y": 380,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Iterate",
      "steps": [
        {
          "from": "client",
          "to": "iter",
          "label": "hasNext()?",
          "note": "The client only knows the Iterator interface. It has no idea the data comes in pages over HTTP."
        },
        {
          "from": "iter",
          "to": "api",
          "label": "fetch page 0",
          "note": "The buffer is empty, so the iterator loads the first page lazily.",
          "vars": {
            "Page": "0"
          }
        },
        {
          "from": "api",
          "to": "buf",
          "label": "100 orders",
          "kind": "ok",
          "note": "The page is kept in memory.",
          "vars": {
            "Buffer": "100 orders"
          }
        },
        {
          "from": "iter",
          "to": "client",
          "label": "next() ×100",
          "kind": "ok",
          "note": "The client gets orders one by one from the buffer.",
          "vars": {
            "Read": "100"
          }
        },
        {
          "from": "iter",
          "to": "api",
          "label": "fetch page 1",
          "note": "When the buffer runs out, the next page is loaded.",
          "vars": {
            "Page": "1"
          }
        },
        {
          "from": "api",
          "to": "iter",
          "label": "empty page",
          "kind": "warn",
          "note": "An empty page means the end."
        },
        {
          "from": "iter",
          "to": "client",
          "label": "hasNext() = false",
          "kind": "ok",
          "note": "The loop stops. The same client code would work for a list, a file or a database cursor.",
          "vars": {
            "Done": "yes"
          }
        }
      ]
    }
  ]
};
