FLOWS["lld-problems/elevator"] = {
  "title": "Dispatching requests and serving floors in one sweep",
  "nodes": [
    {
      "id": "hall",
      "label": "Hall call",
      "sub": "floor 7, UP",
      "icon": "🔼",
      "x": 100,
      "y": 140,
      "w": 140
    },
    {
      "id": "ctrl",
      "label": "Dispatcher",
      "sub": "picks a car",
      "icon": "🎛️",
      "x": 360,
      "y": 250,
      "w": 150
    },
    {
      "id": "e1",
      "label": "Elevator 1",
      "sub": "floor 3, going UP",
      "icon": "🛗",
      "x": 650,
      "y": 110,
      "w": 170
    },
    {
      "id": "e2",
      "label": "Elevator 2",
      "sub": "floor 9, going DOWN",
      "icon": "🛗",
      "x": 650,
      "y": 390,
      "w": 180
    },
    {
      "id": "stops",
      "label": "Stops (sorted)",
      "sub": "5, 7, 10",
      "icon": "🧾",
      "x": 900,
      "y": 250,
      "w": 150
    },
    {
      "id": "car",
      "label": "Car call",
      "sub": "inside: 10",
      "icon": "🔟",
      "x": 100,
      "y": 400,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Assign and serve",
      "steps": [
        {
          "from": "hall",
          "to": "ctrl",
          "label": "request(7, UP)",
          "note": "Someone on floor 7 wants to go up.",
          "vars": {
            "Call": "floor 7 UP"
          }
        },
        {
          "from": "ctrl",
          "to": "e2",
          "label": "cost: wrong direction",
          "kind": "warn",
          "note": "Elevator 2 is moving down, away from the request: high cost."
        },
        {
          "from": "ctrl",
          "to": "e1",
          "label": "assign",
          "kind": "ok",
          "note": "Elevator 1 is below 7 and already going up: lowest cost.",
          "vars": {
            "Assigned": "Elevator 1"
          }
        },
        {
          "from": "e1",
          "to": "stops",
          "label": "add 7",
          "note": "The stop is added to the up-set, kept sorted.",
          "vars": {
            "Stops": "5, 7"
          }
        },
        {
          "from": "car",
          "to": "e1",
          "label": "press 10",
          "note": "Inside the car, a passenger presses 10.",
          "vars": {
            "Stops": "5, 7, 10"
          }
        },
        {
          "from": "e1",
          "to": "stops",
          "label": "serve 5 → 7 → 10",
          "kind": "ok",
          "note": "LOOK algorithm: serve all stops in the current direction, then reverse. No zig-zagging.",
          "vars": {
            "Served": "5, 7, 10"
          }
        }
      ]
    }
  ]
};
