FLOWS["python/functions-modules"] = {
  "title": "Import vs run",
  "nodes": [
    {
      "id": "cli",
      "label": "python3 netcheck.py",
      "sub": "run",
      "icon": "🖥️",
      "x": 140,
      "y": 120
    },
    {
      "id": "other",
      "label": "other script",
      "sub": "import netcheck",
      "icon": "📄",
      "x": 140,
      "y": 400
    },
    {
      "id": "mod",
      "label": "netcheck module",
      "sub": "loads",
      "icon": "🐍",
      "x": 420,
      "y": 260
    },
    {
      "id": "main",
      "label": "__main__ block",
      "sub": "main()",
      "icon": "▶️",
      "x": 700,
      "y": 120
    },
    {
      "id": "fn",
      "label": "check_port",
      "sub": "reused",
      "icon": "🔧",
      "x": 700,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Same file, two uses",
      "steps": [
        {
          "from": "cli",
          "to": "mod",
          "label": "run directly",
          "note": "__name__ is \"__main__\".",
          "vars": {
            "__name__": "__main__"
          }
        },
        {
          "from": "mod",
          "to": "main",
          "label": "main() runs",
          "note": "The command line part runs.",
          "kind": "ok",
          "vars": {
            "Ran": "main()"
          }
        },
        {
          "from": "other",
          "to": "mod",
          "label": "import",
          "note": "__name__ is \"netcheck\", so main() is skipped.",
          "vars": {
            "__name__": "netcheck"
          }
        },
        {
          "from": "other",
          "to": "fn",
          "label": "call function",
          "note": "The other script just reuses check_port.",
          "kind": "ok",
          "code": "if __name__ == \"__main__\":\n    main()",
          "lang": "python",
          "vars": {
            "Port_443": "open"
          }
        }
      ]
    }
  ]
};
