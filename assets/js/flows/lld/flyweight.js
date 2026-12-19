FLOWS["lld/flyweight"] = {
  "title": "Sharing heavy state across thousands of objects",
  "nodes": [
    {
      "id": "map",
      "label": "Map screen",
      "sub": "10,000 store markers",
      "icon": "🗺️",
      "x": 120,
      "y": 260,
      "w": 180
    },
    {
      "id": "factory",
      "label": "IconFactory",
      "sub": "cache by type",
      "icon": "🏭",
      "x": 430,
      "y": 260,
      "w": 160
    },
    {
      "id": "grocery",
      "label": "Grocery icon",
      "sub": "shared, 200 KB",
      "icon": "🛒",
      "x": 780,
      "y": 100,
      "w": 170
    },
    {
      "id": "pharma",
      "label": "Pharmacy icon",
      "sub": "shared, 200 KB",
      "icon": "💊",
      "x": 780,
      "y": 260,
      "w": 170
    },
    {
      "id": "marker",
      "label": "Marker",
      "sub": "lat, lng (extrinsic)",
      "icon": "📍",
      "x": 780,
      "y": 430,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Draw markers",
      "steps": [
        {
          "from": "map",
          "to": "factory",
          "label": "icon(\"grocery\")",
          "note": "Each marker needs an icon image. That image is the heavy, shared (intrinsic) part."
        },
        {
          "from": "factory",
          "to": "grocery",
          "label": "create once",
          "kind": "ok",
          "note": "The first request loads the image and caches it.",
          "vars": {
            "Icon_objects": "1"
          }
        },
        {
          "from": "map",
          "to": "factory",
          "label": "icon(\"grocery\") ×7,000",
          "kind": "ok",
          "note": "Later requests get the same object back. 7,000 grocery markers share one image.",
          "vars": {
            "Markers": "7,000",
            "Icon_objects": "1"
          }
        },
        {
          "from": "factory",
          "to": "pharma",
          "label": "create once",
          "kind": "ok",
          "note": "Pharmacy markers share their own single icon.",
          "vars": {
            "Icon_objects": "2"
          }
        },
        {
          "from": "map",
          "to": "marker",
          "label": "draw(icon, lat, lng)",
          "kind": "ok",
          "note": "Position is extrinsic state passed in at draw time. Memory drops from about 2 GB to a few MB plus small marker objects.",
          "vars": {
            "Memory": "2 images, not 7,000"
          }
        }
      ]
    }
  ]
};
