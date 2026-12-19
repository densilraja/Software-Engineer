FLOWS["lld-problems/linkedin"] = {
  "title": "Connections and degrees on a professional network",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "member",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "asha",
      "label": "Asha",
      "sub": "1st",
      "icon": "👩",
      "x": 360,
      "y": 110
    },
    {
      "id": "ravi",
      "label": "Ravi",
      "sub": "1st",
      "icon": "👨",
      "x": 360,
      "y": 390
    },
    {
      "id": "meena",
      "label": "Meena",
      "sub": "2nd",
      "icon": "👩‍💼",
      "x": 640,
      "y": 250
    },
    {
      "id": "cto",
      "label": "CTO at Acme",
      "sub": "3rd",
      "icon": "🧑‍💼",
      "x": 900,
      "y": 250,
      "w": 150
    },
    {
      "id": "jobs",
      "label": "Jobs",
      "sub": "apply",
      "icon": "💼",
      "x": 640,
      "y": 450,
      "w": 120
    }
  ],
  "scenarios": [
    {
      "name": "Grow and search the network",
      "steps": [
        {
          "from": "you",
          "to": "asha",
          "label": "request → accepted",
          "kind": "ok",
          "note": "A connection is a two-way edge once the request is accepted.",
          "vars": {
            "1st_degree": "Asha"
          }
        },
        {
          "from": "you",
          "to": "ravi",
          "label": "connected",
          "kind": "ok",
          "note": "Your first-degree connections.",
          "vars": {
            "1st_degree": "Asha, Ravi"
          }
        },
        {
          "from": "asha",
          "to": "meena",
          "label": "Asha knows Meena",
          "note": "Meena is a second-degree connection: a friend of a friend.",
          "vars": {
            "2nd_degree": "Meena"
          }
        },
        {
          "from": "meena",
          "to": "cto",
          "label": "3rd degree",
          "note": "Breadth-first search finds the degree, stopping at 3 to keep it cheap.",
          "vars": {
            "3rd_degree": "CTO"
          }
        },
        {
          "from": "you",
          "to": "jobs",
          "label": "apply to Acme",
          "kind": "ok",
          "note": "Job postings show which of your connections work there, using the same graph.",
          "vars": {
            "Connections_at_Acme": "1"
          }
        }
      ]
    }
  ]
};
