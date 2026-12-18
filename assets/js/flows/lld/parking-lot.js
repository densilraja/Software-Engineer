FLOWS["lld/parking-lot"] = {
  "title": "A car parks and exits: the classes collaborating",
  "nodes": [
    {
      "id": "car",
      "label": "Car KA-01-1234",
      "sub": "Vehicle",
      "icon": "🚗",
      "w": 180,
      "x": 110,
      "y": 100
    },
    {
      "id": "entry",
      "label": "EntryGate",
      "sub": "",
      "icon": "🚧",
      "x": 110,
      "y": 300
    },
    {
      "id": "lot",
      "label": "ParkingLot",
      "sub": "singleton",
      "icon": "🅿️",
      "x": 380,
      "y": 200
    },
    {
      "id": "alloc",
      "label": "SpotAllocationStrategy",
      "sub": "NearestFirst",
      "icon": "🧭",
      "w": 220,
      "x": 380,
      "y": 420
    },
    {
      "id": "spot",
      "label": "Spot F1-C07",
      "sub": "CAR",
      "icon": "🔲",
      "x": 650,
      "y": 420
    },
    {
      "id": "board",
      "label": "DisplayBoard",
      "sub": "observer",
      "icon": "📺",
      "x": 650,
      "y": 70
    },
    {
      "id": "ticket",
      "label": "Ticket #T88",
      "sub": "ACTIVE → PAID",
      "icon": "🎫",
      "w": 160,
      "x": 880,
      "y": 250
    },
    {
      "id": "pricing",
      "label": "PricingStrategy",
      "sub": "₹50/hour",
      "icon": "💰",
      "w": 170,
      "x": 880,
      "y": 440
    },
    {
      "id": "exit",
      "label": "ExitGate",
      "sub": "UPI payment",
      "icon": "🏁",
      "x": 880,
      "y": 70
    }
  ],
  "scenarios": [
    {
      "name": "Park",
      "steps": [
        {
          "from": "car",
          "to": "entry",
          "label": "arrives",
          "note": "The vehicle type determines which spot types fit."
        },
        {
          "from": "entry",
          "to": "lot",
          "label": "park(car)",
          "note": "The gate asks the lot to park the vehicle."
        },
        {
          "from": "lot",
          "to": "alloc",
          "label": "find(CAR)",
          "note": "Allocation rules are a pluggable strategy."
        },
        {
          "from": "alloc",
          "to": "spot",
          "label": "F1-C07 free",
          "kind": "ok",
          "note": "The spot is claimed atomically so two gates can't take it."
        },
        {
          "from": "spot",
          "to": "board",
          "label": "CAR free: 41 → 40",
          "note": "Observers update the display board."
        },
        {
          "from": "lot",
          "to": "ticket",
          "label": "issue ticket",
          "kind": "ok",
          "note": "Ticket records vehicle, spot and entry time."
        }
      ]
    },
    {
      "name": "Exit",
      "steps": [
        {
          "from": "exit",
          "to": "ticket",
          "label": "scan #T88 (2 h 10 m)",
          "note": "The driver leaves."
        },
        {
          "from": "ticket",
          "to": "pricing",
          "label": "price(ticket, now)",
          "note": "Pricing is another strategy (weekend, hourly, pass holders)."
        },
        {
          "from": "pricing",
          "to": "exit",
          "label": "₹150 (3 h × ₹50)",
          "note": "Partial hours round up."
        },
        {
          "from": "exit",
          "to": "ticket",
          "label": "paid → PAID/CLOSED",
          "kind": "ok",
          "note": "Ticket state transitions."
        },
        {
          "from": "ticket",
          "to": "spot",
          "label": "release()",
          "kind": "ok",
          "note": "The spot is free again."
        },
        {
          "from": "spot",
          "to": "board",
          "label": "CAR free: 41",
          "note": "Board updated."
        }
      ]
    }
  ]
};
