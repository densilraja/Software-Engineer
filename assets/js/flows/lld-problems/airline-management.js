FLOWS["lld-problems/airline-management"] = {
  "title": "Searching flights and booking a seat",
  "nodes": [
    {
      "id": "pax",
      "label": "Passenger",
      "sub": "BLR → DEL",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "search",
      "label": "FlightSearch",
      "sub": "route + date",
      "icon": "🔍",
      "x": 340,
      "y": 110,
      "w": 150
    },
    {
      "id": "flight",
      "label": "Flight 6E-201",
      "sub": "A320, 180 seats",
      "icon": "✈️",
      "x": 620,
      "y": 110,
      "w": 170
    },
    {
      "id": "seat",
      "label": "Seat 12C",
      "sub": "AISLE, held 10 min",
      "icon": "💺",
      "x": 620,
      "y": 390,
      "w": 170
    },
    {
      "id": "booking",
      "label": "Booking PNR",
      "sub": "passengers, seats",
      "icon": "🎫",
      "x": 880,
      "y": 250,
      "w": 160
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "",
      "icon": "💳",
      "x": 340,
      "y": 400,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Book",
      "steps": [
        {
          "from": "pax",
          "to": "search",
          "label": "BLR → DEL, 24 Dec",
          "note": "Search returns flight instances for that date (a schedule creates daily flights).",
          "vars": {
            "Route": "BLR to DEL, 24 Dec"
          }
        },
        {
          "from": "search",
          "to": "flight",
          "label": "6E-201 ₹5,400",
          "kind": "ok",
          "note": "Fare depends on fare class and seats left.",
          "vars": {
            "Flight": "6E-201, ₹5,400"
          }
        },
        {
          "from": "pax",
          "to": "seat",
          "label": "hold 12C",
          "kind": "ok",
          "note": "The seat is held for the passenger with an expiry, under a per-flight lock.",
          "vars": {
            "Seat_12C": "HELD (10 min)"
          }
        },
        {
          "from": "pax",
          "to": "pay",
          "label": "pay",
          "note": "Payment within the hold time."
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "PNR ABC123",
          "kind": "ok",
          "note": "The booking (PNR) is created and the seat becomes BOOKED.",
          "vars": {
            "PNR": "ABC123",
            "Seat_12C": "BOOKED"
          }
        },
        {
          "at": "seat",
          "label": "hold expired",
          "kind": "warn",
          "note": "If payment doesn't finish in time, the hold is released for others.",
          "vars": {
            "If_unpaid": "12C free again"
          }
        }
      ]
    }
  ]
};
