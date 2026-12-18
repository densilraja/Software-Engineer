FLOWS["hld/uber"] = {
  "title": "Requesting a ride and matching a driver",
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
          "label": "lat, lng, heading",
          "note": "Every online driver sends a location ping every few seconds. With 1M drivers that is about 250k writes per second."
        },
        {
          "from": "loc",
          "to": "geo",
          "label": "update cell",
          "kind": "ok",
          "note": "The driver is placed in a hexagon cell (H3) in memory. Old pings are simply overwritten; history goes to Kafka for analytics."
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
          "note": "The rider asks for a ride from A to B."
        },
        {
          "from": "trip",
          "to": "price",
          "label": "quote",
          "note": "Pricing estimates the fare from distance, time and the surge multiplier for that cell."
        },
        {
          "from": "trip",
          "to": "tripdb",
          "label": "trip REQUESTED",
          "kind": "ok",
          "note": "A trip row is created in state REQUESTED."
        },
        {
          "from": "trip",
          "to": "match",
          "label": "find driver",
          "note": "The trip is handed to matching."
        },
        {
          "from": "match",
          "to": "geo",
          "label": "nearby cells",
          "note": "Matching reads drivers in the rider's cell and its neighbour rings, filtered to available drivers."
        },
        {
          "at": "match",
          "label": "rank by ETA",
          "note": "Candidates are ranked by road ETA, not straight-line distance."
        },
        {
          "from": "match",
          "to": "notify",
          "label": "offer to best driver",
          "note": "The offer goes to one driver at a time with a 15 second timeout, and the driver is locked so two riders can't get them."
        },
        {
          "from": "notify",
          "to": "driver",
          "label": "accept?",
          "kind": "ok",
          "note": "The driver accepts. Matching marks them busy."
        },
        {
          "from": "match",
          "to": "trip",
          "label": "ACCEPTED",
          "kind": "ok",
          "note": "The trip moves to ACCEPTED and the rider sees the car on the map."
        }
      ]
    },
    {
      "name": "Driver declines",
      "steps": [
        {
          "from": "match",
          "to": "notify",
          "label": "offer",
          "note": "The best driver gets the offer."
        },
        {
          "from": "driver",
          "to": "notify",
          "label": "no answer 15s",
          "kind": "warn",
          "note": "The offer times out. The lock on that driver is released."
        },
        {
          "from": "match",
          "to": "geo",
          "label": "next candidate",
          "kind": "ok",
          "note": "Matching tries the next driver, widening the search radius if needed."
        }
      ]
    }
  ]
};
