FLOWS["python/data-structures"] = {
  "title": "Parse JSON into Python",
  "nodes": [
    {
      "id": "api",
      "label": "API / CLI",
      "sub": "JSON text",
      "icon": "🌐",
      "x": 140,
      "y": 260
    },
    {
      "id": "json",
      "label": "json.loads",
      "sub": "parse",
      "icon": "🔧",
      "x": 380,
      "y": 260
    },
    {
      "id": "dict",
      "label": "dict + list",
      "sub": "Python objects",
      "icon": "🧺",
      "x": 620,
      "y": 260
    },
    {
      "id": "filt",
      "label": "comprehension",
      "sub": "filter running",
      "icon": "🔍",
      "x": 860,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Find running instances",
      "steps": [
        {
          "from": "api",
          "to": "json",
          "label": "text",
          "note": "The CLI or API returns a JSON string.",
          "vars": {
            "Instances": "5"
          }
        },
        {
          "from": "json",
          "to": "dict",
          "label": "objects",
          "note": "Objects become dicts and arrays become lists.",
          "vars": {
            "Type": "list of 5 dicts"
          }
        },
        {
          "from": "dict",
          "to": "filt",
          "label": "filter",
          "note": "A comprehension keeps only running ids.",
          "kind": "ok",
          "code": "import json\ndata = json.loads(text)\nrunning = [i[\"id\"] for i in data[\"instances\"] if i[\"state\"] == \"running\"]",
          "lang": "python",
          "vars": {
            "Running": "3 ids"
          }
        }
      ]
    }
  ]
};
