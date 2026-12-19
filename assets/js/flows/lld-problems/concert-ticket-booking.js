FLOWS["lld-problems/concert-ticket-booking"] = {
  "title": "Holding concert seats during a ticket rush",
  "nodes": [
    {
      "id": "fan1",
      "label": "Fan 1",
      "sub": "",
      "icon": "🙋",
      "x": 100,
      "y": 120
    },
    {
      "id": "fan2",
      "label": "Fan 2",
      "sub": "",
      "icon": "🙋‍♀️",
      "x": 100,
      "y": 390
    },
    {
      "id": "svc",
      "label": "BookingService",
      "sub": "hold, confirm",
      "icon": "🎫",
      "x": 380,
      "y": 250,
      "w": 170
    },
    {
      "id": "seat",
      "label": "Seat GOLD-A12",
      "sub": "AVAILABLE → HELD",
      "icon": "💺",
      "x": 680,
      "y": 120,
      "w": 180
    },
    {
      "id": "sweeper",
      "label": "Expiry sweeper",
      "sub": "every 30 s",
      "icon": "⏱️",
      "x": 680,
      "y": 390,
      "w": 160
    },
    {
      "id": "ticket",
      "label": "Ticket",
      "sub": "QR code",
      "icon": "🎟️",
      "x": 910,
      "y": 250,
      "w": 120
    }
  ],
  "scenarios": [
    {
      "name": "Rush for one seat",
      "steps": [
        {
          "from": "fan1",
          "to": "svc",
          "label": "hold A12",
          "note": "Two fans click the same seat at the same moment."
        },
        {
          "from": "svc",
          "to": "seat",
          "label": "CAS AVAILABLE→HELD",
          "kind": "ok",
          "note": "An atomic compare-and-set lets exactly one request win.",
          "vars": {
            "A12": "HELD by Fan 1"
          }
        },
        {
          "from": "fan2",
          "to": "svc",
          "label": "hold A12",
          "note": "The second request arrives a millisecond later."
        },
        {
          "from": "svc",
          "to": "fan2",
          "label": "seat taken",
          "kind": "err",
          "note": "The CAS fails, so Fan 2 is asked to pick another seat.",
          "vars": {
            "Fan_2": "pick another seat"
          }
        },
        {
          "from": "fan1",
          "to": "svc",
          "label": "pay within 8 min",
          "note": "Fan 1 pays."
        },
        {
          "from": "svc",
          "to": "ticket",
          "label": "BOOKED + QR",
          "kind": "ok",
          "note": "The seat becomes BOOKED and a ticket is issued.",
          "vars": {
            "A12": "BOOKED, QR sent"
          }
        },
        {
          "from": "sweeper",
          "to": "seat",
          "label": "release expired holds",
          "kind": "warn",
          "note": "Holds that weren't paid in time go back to AVAILABLE.",
          "vars": {
            "Expired_holds": "back to AVAILABLE"
          }
        }
      ]
    }
  ]
};
