FLOWS["lld/strategy"] = {
  "title": "Checkout delegates shipping cost to the chosen strategy",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "picks delivery",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "checkout",
      "label": "Checkout",
      "sub": "context",
      "icon": "🛒",
      "x": 370,
      "y": 250
    },
    {
      "id": "iface",
      "label": "ShippingStrategy",
      "sub": "cost(parcel)",
      "icon": "🔌",
      "w": 180,
      "x": 370,
      "y": 70
    },
    {
      "id": "std",
      "label": "StandardShipping",
      "sub": "₹40 + ₹10/kg",
      "icon": "🚚",
      "w": 180,
      "x": 790,
      "y": 90
    },
    {
      "id": "exp",
      "label": "ExpressShipping",
      "sub": "₹120 + ₹25/kg",
      "icon": "✈️",
      "w": 180,
      "x": 790,
      "y": 250
    },
    {
      "id": "free",
      "label": "FreeOverThreshold",
      "sub": "₹0 if ≥ ₹999",
      "icon": "🎁",
      "w": 180,
      "x": 790,
      "y": 410
    }
  ],
  "scenarios": [
    {
      "name": "Standard",
      "steps": [
        {
          "from": "user",
          "to": "checkout",
          "label": "Standard, 2 kg",
          "note": "The context is configured with a strategy."
        },
        {
          "from": "checkout",
          "to": "iface",
          "label": "shipping.cost(parcel)",
          "note": "Checkout only knows the interface."
        },
        {
          "from": "checkout",
          "to": "std",
          "label": "delegate",
          "kind": "ok",
          "note": "₹40 + 2×₹10 = ₹60.",
          "vars": {
            "Shipping": "₹60"
          }
        }
      ]
    },
    {
      "name": "Swap at runtime",
      "steps": [
        {
          "from": "user",
          "to": "checkout",
          "label": "switch to Express",
          "note": "SetShipping(new ExpressShipping())."
        },
        {
          "from": "checkout",
          "to": "exp",
          "label": "delegate",
          "kind": "ok",
          "note": "₹120 + 2×₹25 = ₹170.",
          "vars": {
            "Shipping": "₹170"
          }
        },
        {
          "from": "user",
          "to": "checkout",
          "label": "cart now ₹1,200, promo on",
          "note": "Marketing adds a new rule."
        },
        {
          "from": "checkout",
          "to": "free",
          "label": "delegate",
          "kind": "ok",
          "note": "A new strategy class, zero changes to Checkout.",
          "vars": {
            "Shipping": "₹0 (free)"
          }
        }
      ]
    }
  ]
};
