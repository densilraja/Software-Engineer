FLOWS["python/files-errors"] = {
  "title": "Read config safely",
  "nodes": [
    {
      "id": "file",
      "label": "config.yaml",
      "sub": "disk",
      "icon": "📄",
      "x": 140,
      "y": 260
    },
    {
      "id": "load",
      "label": "safe_load",
      "sub": "parse",
      "icon": "🔧",
      "x": 380,
      "y": 260
    },
    {
      "id": "ok",
      "label": "dict",
      "sub": "use it",
      "icon": "✅",
      "x": 640,
      "y": 120
    },
    {
      "id": "err",
      "label": "YAMLError",
      "sub": "caught",
      "icon": "⚠️",
      "x": 640,
      "y": 400
    },
    {
      "id": "exit",
      "label": "exit 1",
      "sub": "CI sees fail",
      "icon": "⛔",
      "x": 880,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Good and bad file",
      "steps": [
        {
          "from": "file",
          "to": "load",
          "label": "read",
          "note": "The file is opened inside a with block."
        },
        {
          "from": "load",
          "to": "ok",
          "label": "valid",
          "note": "A valid file becomes a dict.",
          "kind": "ok",
          "vars": {
            "Config": "port 8080, env dev"
          }
        },
        {
          "from": "load",
          "to": "err",
          "label": "broken",
          "note": "A broken file raises an error that we catch.",
          "kind": "warn",
          "vars": {
            "Error": "YAMLError line 7"
          }
        },
        {
          "from": "err",
          "to": "exit",
          "label": "clear message",
          "note": "We log it and exit with code 1.",
          "kind": "err",
          "code": "try:\n    cfg = yaml.safe_load(Path(\"config.yaml\").read_text())\nexcept yaml.YAMLError as e:\n    raise SystemExit(f\"bad config: {e}\")",
          "lang": "python",
          "vars": {
            "Exit_code": "1"
          }
        }
      ]
    }
  ]
};
