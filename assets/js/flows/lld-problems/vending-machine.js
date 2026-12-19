FLOWS["lld-problems/vending-machine"] = {
  "title": "Vending machine moving between states",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "coins, choice",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "idle",
      "label": "IdleState",
      "sub": "waiting",
      "icon": "😴",
      "x": 380,
      "y": 80,
      "w": 150
    },
    {
      "id": "money",
      "label": "HasMoneyState",
      "sub": "balance ₹30",
      "icon": "🪙",
      "x": 650,
      "y": 80,
      "w": 170
    },
    {
      "id": "disp",
      "label": "DispenseState",
      "sub": "drop item",
      "icon": "📦",
      "x": 650,
      "y": 330,
      "w": 160
    },
    {
      "id": "inv",
      "label": "Inventory",
      "sub": "slot → item, count",
      "icon": "🗄️",
      "x": 900,
      "y": 210,
      "w": 160
    },
    {
      "id": "change",
      "label": "Change",
      "sub": "coins back",
      "icon": "💰",
      "x": 380,
      "y": 400,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Buy a drink",
      "steps": [
        {
          "from": "user",
          "to": "idle",
          "label": "insert ₹20",
          "note": "In IdleState only inserting money is allowed.",
          "vars": {
            "Balance": "₹20",
            "State": "Idle"
          }
        },
        {
          "from": "idle",
          "to": "money",
          "label": "state → HasMoney",
          "kind": "ok",
          "note": "The machine switches state. Each state class handles the buttons differently.",
          "vars": {
            "State": "HasMoney"
          }
        },
        {
          "from": "user",
          "to": "money",
          "label": "insert ₹10, select A2",
          "note": "Balance is ₹30. A2 costs ₹25.",
          "vars": {
            "Balance": "₹30"
          }
        },
        {
          "from": "money",
          "to": "inv",
          "label": "price + stock?",
          "kind": "ok",
          "note": "The item is in stock and the balance is enough.",
          "vars": {
            "A2": "in stock, ₹25"
          }
        },
        {
          "from": "money",
          "to": "disp",
          "label": "state → Dispense",
          "note": "The machine moves to dispensing.",
          "vars": {
            "State": "Dispense"
          }
        },
        {
          "from": "disp",
          "to": "change",
          "label": "return ₹5",
          "kind": "ok",
          "note": "The item drops, change is returned and the machine goes back to Idle.",
          "vars": {
            "Change": "₹5",
            "State": "Idle"
          }
        }
      ]
    },
    {
      "name": "Sold out",
      "steps": [
        {
          "from": "user",
          "to": "money",
          "label": "select B1",
          "note": "The customer picks an item."
        },
        {
          "from": "money",
          "to": "inv",
          "label": "count = 0",
          "kind": "err",
          "note": "Sold out. The machine stays in HasMoney so the customer can choose something else or cancel for a refund.",
          "vars": {
            "B1": "sold out",
            "State": "HasMoney"
          }
        }
      ]
    }
  ]
};
