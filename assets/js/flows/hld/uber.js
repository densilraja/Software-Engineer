FLOWS["hld/uber"] = {
  "title": "Ravi books a cab from Koramangala to the airport",
  "nodes": [
    {
      "id": "driver",
      "label": "Driver app",
      "sub": "GPS every 4s",
      "icon": "🚗",
      "x": 90,
      "y": 100
    },
    {
      "id": "rider",
      "label": "Rider app",
      "sub": "requests a ride",
      "icon": "🙋",
      "x": 90,
      "y": 380
    },
    {
      "id": "loc",
      "label": "Location service",
      "sub": "ingests pings",
      "icon": "📍",
      "x": 330,
      "y": 100,
      "w": 160
    },
    {
      "id": "geo",
      "label": "Geo index",
      "sub": "Redis, H3 cells",
      "icon": "🗺️",
      "x": 600,
      "y": 100,
      "w": 150
    },
    {
      "id": "trip",
      "label": "Trip service",
      "sub": "trip state machine",
      "icon": "🧾",
      "x": 330,
      "y": 380,
      "w": 160
    },
    {
      "id": "match",
      "label": "Matching service",
      "sub": "dispatch",
      "icon": "🤝",
      "x": 600,
      "y": 270,
      "w": 160
    },
    {
      "id": "price",
      "label": "Pricing",
      "sub": "fare + surge",
      "icon": "💲",
      "x": 600,
      "y": 450,
      "w": 140
    },
    {
      "id": "tripdb",
      "label": "Trips DB",
      "sub": "Postgres, sharded",
      "icon": "🗄️",
      "x": 870,
      "y": 380,
      "w": 150
    },
    {
      "id": "notify",
      "label": "Push / socket",
      "sub": "offers to drivers",
      "icon": "🔔",
      "x": 870,
      "y": 190,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Driver locations",
      "steps": [
        {
          "from": "driver",
          "to": "loc",
          "label": "lat, lng every 4 s",
          "note": "Every online driver sends a location ping.",
          "vars": {
            "Drivers_nearby": "-",
            "Trip": "-"
          }
        },
        {
          "from": "loc",
          "to": "geo",
          "label": "update hexagon cell",
          "note": "The driver is placed in an H3 cell in memory. Old points are not stored here.",
          "kind": "ok",
          "vars": {
            "Drivers_nearby": "14"
          }
        }
      ]
    },
    {
      "name": "Request and match",
      "steps": [
        {
          "from": "rider",
          "to": "trip",
          "label": "POST /trips",
          "note": "Ravi asks for a ride to the airport.",
          "vars": {
            "Trip": "REQUESTED",
            "Fare": "-"
          }
        },
        {
          "from": "trip",
          "to": "price",
          "label": "quote",
          "note": "Distance, time and a 1.3x surge give ₹780.",
          "vars": {
            "Fare": "₹780"
          }
        },
        {
          "from": "trip",
          "to": "tripdb",
          "label": "trip REQUESTED",
          "note": "Saved."
        },
        {
          "from": "trip",
          "to": "match",
          "label": "find driver",
          "note": "Handed to matching."
        },
        {
          "from": "match",
          "to": "geo",
          "label": "nearby cells",
          "note": "Drivers in Ravi's cell and the ring around it."
        },
        {
          "at": "match",
          "label": "rank by road ETA",
          "note": "Road ETA, not straight line distance. A driver across a flyover may be closer in time."
        },
        {
          "from": "match",
          "to": "notify",
          "label": "offer to best driver",
          "note": "One driver at a time, 15 seconds to answer."
        },
        {
          "from": "notify",
          "to": "driver",
          "label": "accept?",
          "note": "Driver Suresh accepts and is marked busy."
        },
        {
          "from": "match",
          "to": "trip",
          "label": "ACCEPTED",
          "note": "Ravi sees the car on the map, 4 minutes away.",
          "kind": "ok",
          "vars": {
            "Trip": "ACCEPTED"
          }
        }
      ]
    },
    {
      "name": "Driver does not answer",
      "steps": [
        {
          "from": "match",
          "to": "notify",
          "label": "offer",
          "note": "The best driver gets the offer.",
          "vars": {
            "Trip": "REQUESTED"
          }
        },
        {
          "from": "driver",
          "to": "notify",
          "label": "no answer in 15 s",
          "note": "The offer times out and the lock on that driver is released.",
          "kind": "warn"
        },
        {
          "from": "match",
          "to": "geo",
          "label": "next candidate",
          "note": "The next driver gets it, and the radius grows if needed.",
          "kind": "ok"
        }
      ]
    }
  ]
};
