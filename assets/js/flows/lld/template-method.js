FLOWS["lld/template-method"] = {
  "title": "A fixed import algorithm with steps that subclasses fill in",
  "nodes": [
    {
      "id": "client",
      "label": "Scheduler",
      "sub": "nightly job",
      "icon": "⏰",
      "x": 110,
      "y": 260,
      "w": 150
    },
    {
      "id": "base",
      "label": "DataImporter",
      "sub": "final run() = template",
      "icon": "📋",
      "x": 400,
      "y": 260,
      "w": 200
    },
    {
      "id": "read",
      "label": "read()",
      "sub": "abstract",
      "icon": "📥",
      "x": 760,
      "y": 70,
      "w": 150
    },
    {
      "id": "parse",
      "label": "parse()",
      "sub": "CSV or JSON subclass",
      "icon": "🔍",
      "x": 760,
      "y": 200,
      "w": 190
    },
    {
      "id": "valid",
      "label": "validate()",
      "sub": "hook, default ok",
      "icon": "✅",
      "x": 760,
      "y": 330,
      "w": 170
    },
    {
      "id": "save",
      "label": "save()",
      "sub": "shared in base",
      "icon": "🗄️",
      "x": 760,
      "y": 460,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "CsvProductImporter.run()",
      "steps": [
        {
          "from": "client",
          "to": "base",
          "label": "run()",
          "note": "The caller starts the algorithm. run() is final, so no subclass can change the order of steps."
        },
        {
          "from": "base",
          "to": "read",
          "label": "1. read file",
          "note": "Step one is provided by the subclass (local file, S3, SFTP).",
          "vars": {
            "Read": "products.csv"
          }
        },
        {
          "from": "base",
          "to": "parse",
          "label": "2. parse rows",
          "note": "CsvProductImporter parses comma-separated lines; JsonProductImporter would parse JSON.",
          "vars": {
            "Rows": "1,200"
          }
        },
        {
          "from": "base",
          "to": "valid",
          "label": "3. validate",
          "kind": "warn",
          "note": "A hook method: the base class has a default, and subclasses override it only if they need to.",
          "vars": {
            "Invalid": "14"
          }
        },
        {
          "from": "base",
          "to": "save",
          "label": "4. save batch",
          "kind": "ok",
          "note": "Saving is the same for every importer, so it lives in the base class.",
          "vars": {
            "Saved": "1,186"
          }
        },
        {
          "from": "base",
          "to": "client",
          "label": "ImportReport",
          "kind": "ok",
          "note": "The skeleton is written once; only the varying steps are duplicated per format.",
          "vars": {
            "Report": "1,186 ok, 14 skipped"
          }
        }
      ]
    }
  ]
};
