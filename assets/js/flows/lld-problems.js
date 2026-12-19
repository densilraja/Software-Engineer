FLOWS["lld-problems"] = {
  "title": "How to attack any machine coding problem in 45 minutes",
  "nodes": [
    {
      "id": "req",
      "label": "1. Requirements",
      "sub": "ask, list, scope",
      "icon": "📝",
      "x": 120,
      "y": 110,
      "w": 170
    },
    {
      "id": "ent",
      "label": "2. Entities",
      "sub": "nouns → classes",
      "icon": "🧱",
      "x": 400,
      "y": 110,
      "w": 160
    },
    {
      "id": "rel",
      "label": "3. Relationships",
      "sub": "has-a, is-a, enums",
      "icon": "🔗",
      "x": 680,
      "y": 110,
      "w": 180
    },
    {
      "id": "pat",
      "label": "4. Patterns",
      "sub": "State, Strategy, Observer…",
      "icon": "🧩",
      "x": 880,
      "y": 290,
      "w": 200
    },
    {
      "id": "code",
      "label": "5. Core code",
      "sub": "happy path first",
      "icon": "💻",
      "x": 600,
      "y": 430,
      "w": 160
    },
    {
      "id": "edge",
      "label": "6. Edge cases",
      "sub": "concurrency, errors",
      "icon": "⚠️",
      "x": 330,
      "y": 430,
      "w": 170
    },
    {
      "id": "ext",
      "label": "7. Extensions",
      "sub": "what if…?",
      "icon": "🚀",
      "x": 110,
      "y": 300,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "The 7 steps",
      "steps": [
        {
          "from": "req",
          "to": "ent",
          "label": "5 min of questions",
          "note": "Clarify scope first: what must work, what is out of scope, how many users, any concurrency.",
          "vars": {
            "Time_used": "5 min"
          }
        },
        {
          "from": "ent",
          "to": "rel",
          "label": "find the nouns",
          "note": "Nouns in the requirements become classes: ParkingLot, Floor, Spot, Vehicle, Ticket.",
          "vars": {
            "Classes": "ParkingLot, Floor, Spot, Ticket"
          }
        },
        {
          "from": "rel",
          "to": "pat",
          "label": "who owns whom",
          "note": "Draw has-a and is-a links, and turn fixed sets of values into enums.",
          "vars": {
            "Enums": "VehicleType, SpotType"
          }
        },
        {
          "from": "pat",
          "to": "code",
          "label": "pick 1 or 2 patterns",
          "kind": "ok",
          "note": "Use a pattern only where something varies: State for lifecycles, Strategy for rules, Observer for notifications.",
          "vars": {
            "Patterns": "Strategy, State"
          }
        },
        {
          "from": "code",
          "to": "edge",
          "label": "make it work, then safe",
          "note": "Write the main flow end to end, then handle errors and two users acting at the same time.",
          "vars": {
            "Time_used": "35 min"
          }
        },
        {
          "at": "edge",
          "label": "two users, one seat",
          "kind": "warn",
          "note": "Most machine coding rounds have one concurrency trap. Call it out and lock the right thing.",
          "vars": {
            "Trap": "two cars, one spot"
          }
        },
        {
          "from": "edge",
          "to": "ext",
          "label": "discuss growth",
          "kind": "ok",
          "note": "Finish by showing how a new requirement fits without rewriting classes (Open/Closed).",
          "vars": {
            "Time_used": "45 min"
          }
        }
      ]
    }
  ]
};
