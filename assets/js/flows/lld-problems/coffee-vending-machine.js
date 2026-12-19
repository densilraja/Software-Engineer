FLOWS["lld-problems/coffee-vending-machine"] = {
  "title": "Making a cappuccino with add-ons",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "chooses",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "menu",
      "label": "Menu",
      "sub": "recipes",
      "icon": "📋",
      "x": 330,
      "y": 100,
      "w": 130
    },
    {
      "id": "deco",
      "label": "Add-ons",
      "sub": "extra shot, sugar",
      "icon": "➕",
      "x": 330,
      "y": 400,
      "w": 150
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "₹140",
      "icon": "💳",
      "x": 580,
      "y": 250,
      "w": 140
    },
    {
      "id": "inv",
      "label": "Ingredients",
      "sub": "beans, milk, water",
      "icon": "🫘",
      "x": 840,
      "y": 110,
      "w": 170
    },
    {
      "id": "brew",
      "label": "Brewer",
      "sub": "dispense",
      "icon": "☕",
      "x": 840,
      "y": 390,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Order",
      "steps": [
        {
          "from": "user",
          "to": "menu",
          "label": "Cappuccino ₹120",
          "note": "Each drink is a recipe: amounts of coffee, milk and water.",
          "vars": {
            "Price": "₹120"
          }
        },
        {
          "from": "user",
          "to": "deco",
          "label": "+ extra shot",
          "note": "Add-ons wrap the drink (Decorator): price and recipe both grow."
        },
        {
          "from": "deco",
          "to": "pay",
          "label": "total ₹140",
          "kind": "ok",
          "note": "The decorated drink reports its own total price.",
          "vars": {
            "Price": "₹140"
          }
        },
        {
          "from": "pay",
          "to": "inv",
          "label": "reserve ingredients",
          "note": "Ingredients are checked and deducted together, so the machine never starts a drink it can't finish.",
          "vars": {
            "Milk_left": "180 ml"
          }
        },
        {
          "from": "inv",
          "to": "brew",
          "label": "brew",
          "kind": "ok",
          "note": "The cup is made.",
          "vars": {
            "Cup": "ready"
          }
        },
        {
          "at": "inv",
          "label": "milk < 200 ml",
          "kind": "warn",
          "note": "Low stock notifies the maintenance team (Observer).",
          "vars": {
            "Alert": "milk low"
          }
        }
      ]
    }
  ]
};
