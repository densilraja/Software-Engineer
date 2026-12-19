FLOWS["docker/images-layers"] = {
  "title": "A one line code fix: only one layer changes",
  "nodes": [
    {
      "id": "src",
      "label": "Code change",
      "sub": "src/ only",
      "icon": "✏️",
      "w": 150,
      "x": 100,
      "y": 250
    },
    {
      "id": "l1",
      "label": "Layer 1",
      "sub": "FROM temurin:21-jre",
      "icon": "🧱",
      "w": 190,
      "x": 400,
      "y": 70
    },
    {
      "id": "l2",
      "label": "Layer 2",
      "sub": "COPY pom.xml + deps",
      "icon": "🧱",
      "w": 190,
      "x": 400,
      "y": 190
    },
    {
      "id": "l3",
      "label": "Layer 3",
      "sub": "COPY src + package",
      "icon": "🧱",
      "w": 190,
      "x": 400,
      "y": 310
    },
    {
      "id": "rw",
      "label": "Writable layer",
      "sub": "per container",
      "icon": "📝",
      "w": 170,
      "x": 400,
      "y": 440
    },
    {
      "id": "reg",
      "label": "Registry",
      "sub": "orders:1.4.3",
      "icon": "📦",
      "x": 760,
      "y": 190
    },
    {
      "id": "node",
      "label": "Server",
      "sub": "already has layers 1-2",
      "icon": "🖥️",
      "w": 190,
      "x": 760,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Rebuild",
      "steps": [
        {
          "from": "src",
          "to": "l1",
          "label": "base image unchanged, cached",
          "note": "Same instruction and inputs, reused.",
          "vars": {
            "Rebuilt": "0 layers",
            "Uploaded": "-"
          }
        },
        {
          "from": "src",
          "to": "l2",
          "label": "pom.xml unchanged, cached",
          "note": "Dependencies are not downloaded again."
        },
        {
          "from": "src",
          "to": "l3",
          "label": "src changed, rebuilt",
          "note": "A developer fixed a coupon bug. Only this layer rebuilds: 20 seconds, not 4 minutes.",
          "vars": {
            "Rebuilt": "1 layer"
          }
        },
        {
          "from": "l3",
          "to": "reg",
          "label": "push only layer 3",
          "note": "The registry already has layers 1 and 2.",
          "kind": "ok",
          "vars": {
            "Uploaded": "6 MB"
          }
        }
      ]
    },
    {
      "name": "Run",
      "steps": [
        {
          "from": "reg",
          "to": "node",
          "label": "pull only layer 3",
          "note": "Servers download 6 MB, not 210 MB."
        },
        {
          "from": "node",
          "to": "rw",
          "label": "add a writable layer",
          "note": "Runtime file changes go here and vanish with the container.",
          "kind": "ok"
        }
      ]
    }
  ]
};
