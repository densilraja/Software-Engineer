FLOWS["maven/multi-module"] = {
  "title": "Reactor builds modules in dependency order; -pl -am builds just what you need",
  "nodes": [
    {
      "id": "parent",
      "label": "shop-parent",
      "sub": "packaging pom",
      "icon": "👪",
      "x": 130,
      "y": 250
    },
    {
      "id": "common",
      "label": "shop-common",
      "sub": "DTOs, utils",
      "icon": "🧱",
      "x": 450,
      "y": 250
    },
    {
      "id": "orders",
      "label": "orders-service",
      "icon": "🛒",
      "w": 170,
      "x": 800,
      "y": 120
    },
    {
      "id": "pay",
      "label": "payments-service",
      "icon": "💳",
      "w": 180,
      "x": 800,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Full build",
      "steps": [
        {
          "from": "parent",
          "to": "common",
          "label": "1. build first",
          "note": "The reactor sorts modules: common has no internal deps."
        },
        {
          "from": "common",
          "to": "orders",
          "label": "2. orders (needs common)",
          "note": "2."
        },
        {
          "from": "common",
          "to": "pay",
          "label": "3. payments (needs common)",
          "kind": "ok",
          "note": "With -T, orders and payments build in parallel."
        }
      ]
    },
    {
      "name": "-pl orders-service -am",
      "steps": [
        {
          "from": "parent",
          "to": "common",
          "label": "also-make dependency",
          "note": "Only what orders-service needs…"
        },
        {
          "from": "common",
          "to": "orders",
          "label": "build orders",
          "kind": "ok",
          "note": "Build orders"
        },
        {
          "at": "pay",
          "label": "skipped",
          "kind": "warn",
          "note": "…payments is not built: faster local loops."
        }
      ]
    }
  ]
};
