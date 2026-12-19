FLOWS["lld-problems/hotel-management"] = {
  "title": "Booking a room and checking out",
  "nodes": [
    {
      "id": "guest",
      "label": "Guest",
      "sub": "2 nights, deluxe",
      "icon": "🧳",
      "x": 100,
      "y": 250
    },
    {
      "id": "desk",
      "label": "BookingService",
      "sub": "search, book",
      "icon": "🛎️",
      "x": 350,
      "y": 250,
      "w": 170
    },
    {
      "id": "rooms",
      "label": "Rooms",
      "sub": "type, floor",
      "icon": "🛏️",
      "x": 640,
      "y": 100,
      "w": 130
    },
    {
      "id": "cal",
      "label": "Room calendar",
      "sub": "date → booking",
      "icon": "📅",
      "x": 640,
      "y": 400,
      "w": 160
    },
    {
      "id": "bill",
      "label": "Invoice",
      "sub": "room + services",
      "icon": "🧾",
      "x": 900,
      "y": 250,
      "w": 140
    },
    {
      "id": "hk",
      "label": "Housekeeping",
      "sub": "clean after checkout",
      "icon": "🧹",
      "x": 900,
      "y": 430,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Stay",
      "steps": [
        {
          "from": "guest",
          "to": "desk",
          "label": "deluxe, 20-22 Dec",
          "note": "The guest asks for a room type and dates.",
          "vars": {
            "Ask": "deluxe, 20-22 Dec"
          }
        },
        {
          "from": "desk",
          "to": "cal",
          "label": "free for each night?",
          "note": "A room is available if none of the nights is taken."
        },
        {
          "from": "cal",
          "to": "rooms",
          "label": "room 305",
          "kind": "ok",
          "note": "Room 305 is free for both nights.",
          "vars": {
            "Room": "305 free"
          }
        },
        {
          "from": "desk",
          "to": "cal",
          "label": "reserve nights",
          "kind": "ok",
          "note": "Both nights are marked booked in one synchronized step.",
          "vars": {
            "Room_305": "booked 2 nights"
          }
        },
        {
          "from": "guest",
          "to": "bill",
          "label": "checkout",
          "note": "At checkout, room charges plus minibar and room service are added.",
          "vars": {
            "Bill": "₹9,400"
          }
        },
        {
          "from": "bill",
          "to": "hk",
          "label": "room → CLEANING",
          "kind": "ok",
          "note": "The room goes to cleaning and then back to available.",
          "vars": {
            "Room_305": "CLEANING"
          }
        }
      ]
    }
  ]
};
