FLOWS["maven/multi-module"] = {
  "title": "Food app repo: shop-common, orders and payments in one reactor build",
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
          "note": "The reactor sorts modules: common has no internal deps.",
          "vars": {
            "Built": "shop-common"
          }
        },
        {
          "from": "common",
          "to": "orders",
          "label": "2. orders (needs common)",
          "note": "2.",
          "vars": {
            "Built": "orders-service"
          }
        },
        {
          "from": "common",
          "to": "pay",
          "label": "3. payments (needs common)",
          "kind": "ok",
          "note": "With -T, orders and payments build in parallel.",
          "vars": {
            "Built": "payments-service"
          }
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
          "note": "Only what orders-service needs…",
          "vars": {
            "Built": "shop-common"
          }
        },
        {
          "from": "common",
          "to": "orders",
          "label": "build orders",
          "kind": "ok",
          "note": "Build orders",
          "vars": {
            "Built": "orders-service"
          }
        },
        {
          "at": "pay",
          "label": "skipped",
          "kind": "warn",
          "note": "…payments is not built: faster local loops.",
          "vars": {
            "Skipped": "payments",
            "Time": "40s (was 2m)"
          }
        }
      ]
    }
  ]
};
