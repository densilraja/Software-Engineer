FLOWS["maven/dependencies"] = {
  "title": "Transitive dependencies and nearest-wins conflict resolution",
  "nodes": [
    {
      "id": "app",
      "label": "orders",
      "sub": "your project",
      "icon": "📦",
      "x": 110,
      "y": 250
    },
    {
      "id": "a",
      "label": "lib-A",
      "icon": "📚",
      "x": 360,
      "y": 120
    },
    {
      "id": "b",
      "label": "lib-B",
      "icon": "📚",
      "x": 360,
      "y": 380
    },
    {
      "id": "c",
      "label": "lib-C",
      "icon": "📚",
      "x": 600,
      "y": 380
    },
    {
      "id": "g31",
      "label": "guava 31",
      "sub": "depth 2 (wins)",
      "icon": "🟢",
      "x": 620,
      "y": 120,
      "w": 160
    },
    {
      "id": "g33",
      "label": "guava 33",
      "sub": "depth 3 (omitted)",
      "icon": "⚪",
      "x": 860,
      "y": 380,
      "w": 170
    },
    {
      "id": "dm",
      "label": "dependencyManagement",
      "sub": "pin guava 33",
      "icon": "📌",
      "w": 210,
      "x": 860,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Nearest wins",
      "steps": [
        {
          "from": "app",
          "to": "a",
          "label": "compile dep",
          "note": "You declare A and B."
        },
        {
          "from": "a",
          "to": "g31",
          "label": "needs guava 31",
          "note": "Transitive dependency, depth 2."
        },
        {
          "from": "app",
          "to": "b",
          "label": "compile dep",
          "note": "Compile dep"
        },
        {
          "from": "b",
          "to": "c",
          "label": "",
          "note": "Step 4"
        },
        {
          "from": "c",
          "to": "g33",
          "label": "needs guava 33",
          "kind": "warn",
          "note": "Deeper in the tree (depth 3)."
        },
        {
          "at": "g31",
          "label": "Maven picks 31",
          "kind": "err",
          "note": "Nearest wins."
        }
      ]
    },
    {
      "name": "Fix",
      "steps": [
        {
          "from": "dm",
          "to": "app",
          "label": "manage guava 33.3.1",
          "kind": "ok",
          "note": "DependencyManagement (or a BOM) fixes the version for the whole tree."
        },
        {
          "from": "app",
          "to": "g33",
          "label": "everyone uses 33",
          "kind": "ok",
          "note": "Verify with mvn dependency:tree -Dverbose."
        }
      ]
    }
  ]
};
