FLOWS["lld/ocp"] = {
  "title": "Adding a Festival discount: editing a switch vs plugging in a class",
  "nodes": [
    {
      "id": "dev",
      "label": "New requirement",
      "sub": "Festival 15% off",
      "icon": "🎉",
      "w": 180,
      "x": 110,
      "y": 250
    },
    {
      "id": "switch",
      "label": "switch(customerType)",
      "sub": "edit existing code",
      "icon": "🔀",
      "w": 200,
      "x": 430,
      "y": 80
    },
    {
      "id": "calc",
      "label": "DiscountCalculator",
      "sub": "List<DiscountPolicy>",
      "icon": "🧮",
      "w": 200,
      "x": 430,
      "y": 330
    },
    {
      "id": "premium",
      "label": "PremiumDiscount",
      "sub": "10%",
      "icon": "⭐",
      "w": 170,
      "x": 800,
      "y": 200
    },
    {
      "id": "employee",
      "label": "EmployeeDiscount",
      "sub": "30%",
      "icon": "🧑‍💼",
      "w": 170,
      "x": 800,
      "y": 320
    },
    {
      "id": "festival",
      "label": "FestivalDiscount",
      "sub": "NEW class",
      "icon": "🪔",
      "w": 170,
      "x": 800,
      "y": 440
    },
    {
      "id": "regress",
      "label": "Regression risk",
      "sub": "all cases retested",
      "icon": "⚠️",
      "w": 180,
      "x": 800,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Modification",
      "steps": [
        {
          "from": "dev",
          "to": "switch",
          "label": "add case FESTIVAL",
          "note": "The tested class is opened and edited."
        },
        {
          "from": "switch",
          "to": "regress",
          "label": "redeploy + retest every branch",
          "kind": "err",
          "note": "A typo could break Premium or Employee discounts.",
          "vars": {
            "Retest": "every discount"
          }
        }
      ]
    },
    {
      "name": "Extension",
      "steps": [
        {
          "from": "dev",
          "to": "festival",
          "label": "new class implements DiscountPolicy",
          "kind": "ok",
          "note": "No existing file changes.",
          "vars": {
            "Files_changed": "0"
          }
        },
        {
          "from": "festival",
          "to": "calc",
          "label": "auto-registered by Spring",
          "note": "The calculator receives all policies as a list."
        },
        {
          "from": "calc",
          "to": "premium",
          "label": "supports(order)?",
          "note": "Each policy decides if it applies.",
          "vars": {
            "Premium": "no"
          }
        },
        {
          "from": "calc",
          "to": "festival",
          "label": "supports → 15%",
          "kind": "ok",
          "note": "The best applicable discount wins.",
          "vars": {
            "Discount": "15% festival"
          }
        }
      ]
    }
  ]
};
