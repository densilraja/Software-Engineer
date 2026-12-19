FLOWS["lld-problems/car-rental"] = {
  "title": "Searching and reserving a car for dates",
  "nodes": [
    {
      "id": "user",
      "label": "Customer",
      "sub": "Goa, 12-15 Jan",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "search",
      "label": "SearchService",
      "sub": "location + dates",
      "icon": "🔍",
      "x": 350,
      "y": 120,
      "w": 160
    },
    {
      "id": "car",
      "label": "Car KA-05",
      "sub": "SUV",
      "icon": "🚙",
      "x": 640,
      "y": 120,
      "w": 140
    },
    {
      "id": "res",
      "label": "Reservations",
      "sub": "per car, by date",
      "icon": "📅",
      "x": 640,
      "y": 390,
      "w": 160
    },
    {
      "id": "price",
      "label": "Pricing",
      "sub": "daily + insurance",
      "icon": "💲",
      "x": 350,
      "y": 400,
      "w": 140
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "deposit",
      "icon": "💳",
      "x": 890,
      "y": 250,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Reserve",
      "steps": [
        {
          "from": "user",
          "to": "search",
          "label": "SUV, Goa, 12-15 Jan",
          "note": "Search filters by location and type.",
          "vars": {
            "Search": "SUV, Goa, 12-15 Jan"
          }
        },
        {
          "from": "search",
          "to": "res",
          "label": "overlap check",
          "note": "A car is free if no reservation overlaps: existing.start < new.end and new.start < existing.end."
        },
        {
          "from": "res",
          "to": "car",
          "label": "KA-05 free",
          "kind": "ok",
          "note": "Only cars with no overlapping booking are shown.",
          "vars": {
            "Free": "KA-05"
          }
        },
        {
          "from": "user",
          "to": "price",
          "label": "quote",
          "note": "3 days × daily rate + insurance + weekend surcharge (pricing strategy).",
          "vars": {
            "Quote": "3 days, ₹7,800"
          }
        },
        {
          "from": "price",
          "to": "pay",
          "label": "pay deposit",
          "kind": "ok",
          "note": "The deposit is taken.",
          "vars": {
            "Deposit": "paid"
          }
        },
        {
          "from": "pay",
          "to": "res",
          "label": "confirm (locked check)",
          "kind": "ok",
          "note": "The overlap check is repeated under a lock per car when saving, so two people can't book the same dates.",
          "vars": {
            "Booking": "confirmed"
          }
        }
      ]
    }
  ]
};
