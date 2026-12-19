FLOWS["lld-problems/ride-sharing"] = {
  "title": "Ride lifecycle with matching and fare strategies",
  "nodes": [
    {
      "id": "rider",
      "label": "Rider",
      "sub": "requests",
      "icon": "🙋",
      "x": 100,
      "y": 250
    },
    {
      "id": "svc",
      "label": "RideService",
      "sub": "orchestrates",
      "icon": "🧭",
      "x": 340,
      "y": 250,
      "w": 150
    },
    {
      "id": "match",
      "label": "MatchingStrategy",
      "sub": "nearest available",
      "icon": "🤝",
      "x": 620,
      "y": 90,
      "w": 190
    },
    {
      "id": "driver",
      "label": "Driver",
      "sub": "AVAILABLE → ON_TRIP",
      "icon": "🚗",
      "x": 900,
      "y": 90,
      "w": 170
    },
    {
      "id": "ride",
      "label": "Ride",
      "sub": "state machine",
      "icon": "🧾",
      "x": 620,
      "y": 410,
      "w": 140
    },
    {
      "id": "fare",
      "label": "FareStrategy",
      "sub": "base + km + min",
      "icon": "💲",
      "x": 900,
      "y": 410,
      "w": 160
    }
  ],
  "scenarios": [
    {
      "name": "Book a ride",
      "steps": [
        {
          "from": "rider",
          "to": "svc",
          "label": "request(pickup, drop, SEDAN)",
          "note": "The rider requests a ride type.",
          "vars": {
            "Ride": "SEDAN requested"
          }
        },
        {
          "from": "svc",
          "to": "match",
          "label": "find driver",
          "note": "A matching strategy picks a driver; it can be swapped for rating-based or batch matching."
        },
        {
          "from": "match",
          "to": "driver",
          "label": "nearest SEDAN",
          "kind": "ok",
          "note": "The driver is reserved atomically so no other ride gets them.",
          "vars": {
            "Driver": "reserved"
          }
        },
        {
          "from": "svc",
          "to": "ride",
          "label": "REQUESTED → ACCEPTED",
          "kind": "ok",
          "note": "The ride moves through allowed states only.",
          "vars": {
            "State": "ACCEPTED"
          }
        },
        {
          "from": "ride",
          "to": "fare",
          "label": "COMPLETED: 12 km, 28 min",
          "note": "At completion, a fare strategy computes the price (with surge if any).",
          "vars": {
            "Trip": "12 km, 28 min"
          }
        },
        {
          "from": "fare",
          "to": "rider",
          "label": "₹318",
          "kind": "ok",
          "note": "The rider pays and both rate each other; the driver becomes AVAILABLE again.",
          "vars": {
            "Fare": "₹318"
          }
        }
      ]
    }
  ]
};
