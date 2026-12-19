FLOWS["logging/log-levels"] = {
  "title": "Filtering by configured threshold (INFO)",
  "nodes": [
    {
      "id": "d",
      "label": "DEBUG",
      "sub": "dropped",
      "icon": "🔇",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 155
    },
    {
      "id": "i",
      "label": "INFO / WARN",
      "sub": "emitted",
      "icon": "📄",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 155
    },
    {
      "id": "e",
      "label": "ERROR",
      "sub": "emitted + alert",
      "icon": "🚨",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 155
    },
    {
      "id": "out",
      "label": "Log Store",
      "sub": "indexed",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 355
    }
  ],
  "scenarios": [
    {
      "name": "Threshold = INFO",
      "steps": [
        {
          "at": "d",
          "label": "discarded",
          "note": "DEBUG/TRACE are skipped with near-zero cost.",
          "vars": {
            "DEBUG": "\"cart recalculated\" dropped"
          }
        },
        {
          "from": "i",
          "to": "out",
          "label": "store",
          "kind": "ok",
          "note": "INFO and WARN are written to stdout.",
          "vars": {
            "INFO": "\"order 48213 placed\" kept"
          }
        },
        {
          "from": "e",
          "to": "out",
          "label": "store + page",
          "kind": "err",
          "note": "ERROR triggers monitoring alerts.",
          "vars": {
            "ERROR": "\"payment failed 48213\" kept + alert"
          }
        }
      ]
    }
  ]
};
