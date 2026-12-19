FLOWS["java/jvm-architecture"] = {
  "title": "Class loading with parent delegation, then execution",
  "nodes": [
    {
      "id": "jar",
      "label": "app.jar",
      "sub": "com.shop.OrderService",
      "icon": "📦",
      "w": 190,
      "x": 120,
      "y": 260
    },
    {
      "id": "app",
      "label": "Application",
      "sub": "classpath / modules",
      "icon": "📥",
      "w": 180,
      "x": 410,
      "y": 400
    },
    {
      "id": "platform",
      "label": "Platform",
      "sub": "java.sql, …",
      "icon": "📥",
      "w": 160,
      "x": 410,
      "y": 250
    },
    {
      "id": "boot",
      "label": "Bootstrap",
      "sub": "java.lang, java.util",
      "icon": "📥",
      "w": 180,
      "x": 410,
      "y": 100
    },
    {
      "id": "link",
      "label": "Link",
      "sub": "verify · prepare · resolve",
      "icon": "🔗",
      "w": 200,
      "x": 700,
      "y": 400
    },
    {
      "id": "init",
      "label": "Initialise",
      "sub": "static {} runs",
      "icon": "⚡",
      "w": 160,
      "x": 700,
      "y": 250
    },
    {
      "id": "meta",
      "label": "Metaspace",
      "sub": "class metadata",
      "icon": "🗂️",
      "w": 160,
      "x": 700,
      "y": 100
    },
    {
      "id": "exec",
      "label": "Execution engine",
      "sub": "interpreter → C1 → C2",
      "icon": "🚀",
      "w": 200,
      "x": 890,
      "y": 175
    }
  ],
  "scenarios": [
    {
      "name": "Load a class",
      "steps": [
        {
          "from": "jar",
          "to": "app",
          "label": "need OrderService",
          "note": "The first time code uses OrderService, the Application class loader is asked to load it.",
          "vars": {
            "Need": "OrderService"
          }
        },
        {
          "from": "app",
          "to": "platform",
          "label": "delegate to parent",
          "note": "Parent delegation: before looking itself, it asks its parent…"
        },
        {
          "from": "platform",
          "to": "boot",
          "label": "delegate to parent",
          "note": "…which asks Bootstrap, the root loader for core JDK classes."
        },
        {
          "from": "boot",
          "to": "platform",
          "label": "not mine",
          "kind": "warn",
          "note": "Bootstrap doesn't have com.shop.OrderService."
        },
        {
          "from": "platform",
          "to": "app",
          "label": "not mine",
          "kind": "warn",
          "note": "Neither does Platform."
        },
        {
          "at": "app",
          "label": "found in app.jar",
          "kind": "ok",
          "note": "Now the Application loader loads it itself.",
          "vars": {
            "Loaded_by": "Application loader"
          }
        },
        {
          "from": "app",
          "to": "link",
          "label": "bytecode",
          "note": "Linking: the verifier checks the bytecode is safe, static fields get default values, references get resolved."
        },
        {
          "from": "link",
          "to": "init",
          "label": "<clinit>",
          "note": "Initialisation: static initialisers run, once.",
          "vars": {
            "Static_init": "done once"
          }
        },
        {
          "from": "init",
          "to": "meta",
          "label": "store metadata",
          "note": "Class structure and method bytecode live in Metaspace (native memory)."
        },
        {
          "from": "meta",
          "to": "exec",
          "label": "run methods",
          "kind": "ok",
          "note": "The interpreter starts executing immediately; hot methods get JIT-compiled to native code by C1 then C2."
        }
      ]
    },
    {
      "name": "Core class",
      "steps": [
        {
          "from": "jar",
          "to": "app",
          "label": "need java.lang.String",
          "note": "Your code uses String."
        },
        {
          "from": "app",
          "to": "platform",
          "label": "delegate",
          "note": "Delegated upward…"
        },
        {
          "from": "platform",
          "to": "boot",
          "label": "delegate",
          "note": "…to Bootstrap."
        },
        {
          "at": "boot",
          "label": "loaded by Bootstrap",
          "kind": "ok",
          "note": "Bootstrap owns java.lang, so the trusted JDK version is always used, even if someone ships a fake java/lang/String.class in a jar.",
          "vars": {
            "Loaded_by": "Bootstrap"
          }
        }
      ]
    }
  ]
};
