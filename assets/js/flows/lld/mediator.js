FLOWS["lld/mediator"] = {
  "title": "Ravi fills the delivery address form",
  "nodes": [
    {
      "id": "country",
      "label": "Country dropdown",
      "sub": "colleague",
      "icon": "🌍",
      "x": 140,
      "y": 100,
      "w": 180
    },
    {
      "id": "state",
      "label": "State dropdown",
      "sub": "colleague",
      "icon": "🗺️",
      "x": 140,
      "y": 420,
      "w": 170
    },
    {
      "id": "med",
      "label": "AddressFormMediator",
      "sub": "knows everyone",
      "icon": "🧭",
      "x": 500,
      "y": 260,
      "w": 210
    },
    {
      "id": "pin",
      "label": "PIN code field",
      "sub": "colleague",
      "icon": "🔢",
      "x": 860,
      "y": 100,
      "w": 170
    },
    {
      "id": "submit",
      "label": "Submit button",
      "sub": "colleague",
      "icon": "✅",
      "x": 860,
      "y": 420,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "User changes country",
      "steps": [
        {
          "from": "country",
          "to": "med",
          "label": "changed(\"India\")",
          "note": "The dropdown only tells the mediator. It doesn't know other widgets exist.",
          "vars": {
            "Country": "India"
          }
        },
        {
          "from": "med",
          "to": "state",
          "label": "load Indian states",
          "kind": "ok",
          "note": "The mediator decides who should react.",
          "vars": {
            "States": "Indian states loaded"
          }
        },
        {
          "from": "med",
          "to": "pin",
          "label": "6-digit rule",
          "kind": "ok",
          "note": "It switches the PIN validation to six digits.",
          "vars": {
            "PIN_rule": "6 digits"
          }
        },
        {
          "from": "med",
          "to": "submit",
          "label": "disable",
          "kind": "warn",
          "note": "Submit stays disabled until the form is valid.",
          "vars": {
            "Submit": "disabled"
          }
        },
        {
          "from": "pin",
          "to": "med",
          "label": "valid(\"560001\")",
          "note": "When the PIN becomes valid, it reports to the mediator.",
          "vars": {
            "PIN": "560001 (valid)"
          }
        },
        {
          "from": "med",
          "to": "submit",
          "label": "enable",
          "kind": "ok",
          "note": "All the rules live in one class instead of every widget referencing every other.",
          "vars": {
            "Submit": "enabled"
          }
        }
      ]
    }
  ]
};
