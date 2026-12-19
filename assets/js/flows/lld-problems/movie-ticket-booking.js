FLOWS["lld-problems/movie-ticket-booking"] = {
  "title": "Booking movie seats in code",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "catalog",
      "label": "Catalog",
      "sub": "movie → shows by city",
      "icon": "🎬",
      "x": 340,
      "y": 90,
      "w": 190
    },
    {
      "id": "show",
      "label": "Show",
      "sub": "screen 2, 7 PM",
      "icon": "📽️",
      "x": 340,
      "y": 410,
      "w": 140
    },
    {
      "id": "lock",
      "label": "SeatLockProvider",
      "sub": "TTL locks",
      "icon": "🔒",
      "x": 640,
      "y": 250,
      "w": 180
    },
    {
      "id": "booking",
      "label": "Booking",
      "sub": "CREATED → CONFIRMED",
      "icon": "🎟️",
      "x": 900,
      "y": 120,
      "w": 180
    },
    {
      "id": "pay",
      "label": "Payment",
      "sub": "",
      "icon": "💳",
      "x": 900,
      "y": 390,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Book",
      "steps": [
        {
          "from": "user",
          "to": "catalog",
          "label": "Bengaluru, today",
          "note": "Movies and shows are listed for the city and date.",
          "vars": {
            "City": "Bengaluru"
          }
        },
        {
          "from": "user",
          "to": "show",
          "label": "seat map",
          "note": "Available seats = all seats minus booked minus currently locked."
        },
        {
          "from": "show",
          "to": "lock",
          "label": "lock F7, F8 for user",
          "kind": "ok",
          "note": "The lock provider locks all chosen seats or none, with a timeout.",
          "vars": {
            "Locked": "F7, F8 (10 min)"
          }
        },
        {
          "from": "lock",
          "to": "booking",
          "label": "booking CREATED",
          "note": "A booking is created holding the seats.",
          "vars": {
            "Booking": "CREATED"
          }
        },
        {
          "from": "booking",
          "to": "pay",
          "label": "pay ₹500",
          "kind": "ok",
          "note": "Payment must finish while the lock is still valid.",
          "vars": {
            "Paid": "₹500"
          }
        },
        {
          "from": "pay",
          "to": "booking",
          "label": "CONFIRMED",
          "kind": "ok",
          "note": "The booking is confirmed, seats become booked and the locks are released.",
          "vars": {
            "Booking": "CONFIRMED"
          }
        }
      ]
    }
  ]
};
