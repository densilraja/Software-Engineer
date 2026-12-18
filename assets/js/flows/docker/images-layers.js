FLOWS["docker/images-layers"] = {
  "title": "Layer cache on a rebuild, and sharing layers on pull",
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
          "label": "FROM unchanged → cache",
          "kind": "ok",
          "note": "Instruction and inputs identical: reuse."
        },
        {
          "from": "src",
          "to": "l2",
          "label": "pom.xml unchanged → cache",
          "kind": "ok",
          "note": "Dependencies aren't downloaded again."
        },
        {
          "from": "src",
          "to": "l3",
          "label": "src changed → rebuild",
          "kind": "warn",
          "note": "Only this layer (and any after it) is rebuilt: seconds, not minutes."
        },
        {
          "from": "l3",
          "to": "reg",
          "label": "push: only layer 3 uploaded",
          "kind": "ok",
          "note": "The registry already has layers 1–2."
        }
      ]
    },
    {
      "name": "Run",
      "steps": [
        {
          "from": "reg",
          "to": "node",
          "label": "pull: download layer 3 only",
          "kind": "ok",
          "note": "Layers are shared by digest across images and versions."
        },
        {
          "from": "node",
          "to": "rw",
          "label": "docker run → add writable layer",
          "note": "Changes at runtime go here (copy-on-write) and vanish with the container."
        }
      ]
    }
  ]
};
