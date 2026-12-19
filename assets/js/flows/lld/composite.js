FLOWS["lld/composite"] = {
  "title": "Treating a single item and a bundle the same way",
  "nodes": [
    {
      "id": "client",
      "label": "Cart",
      "sub": "total()",
      "icon": "🛒",
      "x": 110,
      "y": 260,
      "w": 140
    },
    {
      "id": "combo",
      "label": "Festive combo",
      "sub": "composite",
      "icon": "🎁",
      "x": 400,
      "y": 160,
      "w": 170
    },
    {
      "id": "laptop",
      "label": "Laptop ₹55,000",
      "sub": "leaf",
      "icon": "💻",
      "x": 400,
      "y": 400,
      "w": 170
    },
    {
      "id": "mouse",
      "label": "Mouse ₹800",
      "sub": "leaf",
      "icon": "🖱️",
      "x": 740,
      "y": 70,
      "w": 150
    },
    {
      "id": "inner",
      "label": "Accessory pack",
      "sub": "composite inside composite",
      "icon": "📦",
      "x": 740,
      "y": 260,
      "w": 220
    },
    {
      "id": "bag",
      "label": "Bag ₹1,200",
      "sub": "leaf",
      "icon": "🎒",
      "x": 740,
      "y": 450,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Price the cart",
      "steps": [
        {
          "from": "client",
          "to": "laptop",
          "label": "price()",
          "kind": "ok",
          "note": "A leaf returns its own price: 55,000.",
          "vars": {
            "Laptop": "₹55,000"
          }
        },
        {
          "from": "client",
          "to": "combo",
          "label": "price()",
          "note": "The cart calls exactly the same method on a bundle. It doesn't check what type it is."
        },
        {
          "from": "combo",
          "to": "mouse",
          "label": "price()",
          "kind": "ok",
          "note": "The composite asks each child: 800.",
          "vars": {
            "Mouse": "₹800"
          }
        },
        {
          "from": "combo",
          "to": "inner",
          "label": "price()",
          "note": "A child can itself be a composite, so the call goes deeper."
        },
        {
          "from": "inner",
          "to": "bag",
          "label": "price()",
          "kind": "ok",
          "note": "Leaf: 1,200.",
          "vars": {
            "Bag": "₹1,200"
          }
        },
        {
          "from": "combo",
          "to": "client",
          "label": "2,000 - 10% = 1,800",
          "kind": "ok",
          "note": "The composite adds up its children and applies the combo discount. Cart total is 56,800.",
          "vars": {
            "Combo": "₹1,800",
            "Cart": "₹56,800"
          }
        }
      ]
    }
  ]
};
