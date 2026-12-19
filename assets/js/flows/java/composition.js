FLOWS["java/composition"] = {
  "title": "HAS-A relationships and their lifetimes",
  "nodes": [
    {
      "id": "house",
      "label": "House",
      "icon": "🏠",
      "x": 110,
      "y": 120,
      "w": 130
    },
    {
      "id": "room1",
      "label": "Room-1",
      "icon": "🚪",
      "x": 330,
      "y": 75,
      "w": 130
    },
    {
      "id": "room2",
      "label": "Room-2",
      "icon": "🚪",
      "x": 330,
      "y": 170,
      "w": 130
    },
    {
      "id": "team",
      "label": "Team A",
      "icon": "👕",
      "x": 600,
      "y": 120,
      "w": 130
    },
    {
      "id": "player",
      "label": "Player",
      "sub": "exists independently",
      "icon": "🧍",
      "w": 170,
      "x": 860,
      "y": 75
    },
    {
      "id": "team2",
      "label": "Team B",
      "icon": "👕",
      "x": 860,
      "y": 175,
      "w": 130
    },
    {
      "id": "duck",
      "label": "Duck",
      "sub": "has behaviours",
      "icon": "🦆",
      "x": 120,
      "y": 390,
      "w": 150
    },
    {
      "id": "fly",
      "label": "FlyBehaviour",
      "sub": "interface",
      "icon": "🪽",
      "w": 160,
      "x": 420,
      "y": 330
    },
    {
      "id": "quack",
      "label": "QuackBehaviour",
      "sub": "interface",
      "icon": "🗣️",
      "w": 170,
      "x": 420,
      "y": 460
    },
    {
      "id": "wings",
      "label": "FlyWithWings",
      "icon": "🦅",
      "w": 160,
      "x": 760,
      "y": 330
    },
    {
      "id": "nofly",
      "label": "CannotFly",
      "sub": "swapped at runtime",
      "icon": "🚫",
      "w": 170,
      "x": 760,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Composition vs aggregation",
      "steps": [
        {
          "from": "house",
          "to": [
            "room1",
            "room2"
          ],
          "label": "new Room()",
          "note": "Composition: the House creates its rooms inside its constructor.",
          "code": "House(int n) { for (…) rooms.add(new Room(\"Room-\" + i)); }",
          "vars": {
            "Rooms": "2 (owned by house)"
          }
        },
        {
          "at": "house",
          "label": "house = null → GC",
          "kind": "err",
          "note": "When the house is gone, its rooms become unreachable too: the parts share the whole's lifetime.",
          "vars": {
            "Rooms": "gone with the house"
          }
        },
        {
          "from": "player",
          "to": "team",
          "label": "team.add(player)",
          "note": "Aggregation: the player was created elsewhere and is only referenced by the team.",
          "code": "Player p = new Player(\"Rohit\");\nteamA.add(p);",
          "vars": {
            "Team_A": "has player"
          }
        },
        {
          "from": "team",
          "to": "player",
          "label": "team disbanded",
          "kind": "warn",
          "note": "If Team A is deleted the player still exists…",
          "vars": {
            "Player": "still exists"
          }
        },
        {
          "from": "player",
          "to": "team2",
          "label": "joins Team B",
          "kind": "ok",
          "note": "…and can join another team.",
          "vars": {
            "Team_B": "has player"
          }
        }
      ]
    },
    {
      "name": "Composition over inheritance",
      "steps": [
        {
          "from": "duck",
          "to": "fly",
          "label": "performFly()",
          "note": "Instead of subclassing FlyingDuck, RubberDuck… the Duck HAS a FlyBehaviour and delegates to it.",
          "code": "void performFly() { fly.fly(); }"
        },
        {
          "from": "fly",
          "to": "wings",
          "label": "fly()",
          "kind": "ok",
          "note": "Currently a FlyWithWings implementation is plugged in.",
          "vars": {
            "Fly": "FlyWithWings"
          }
        },
        {
          "from": "duck",
          "to": "quack",
          "label": "performQuack()",
          "note": "Quacking is another independent part."
        },
        {
          "at": "duck",
          "label": "setFly(new CannotFly())",
          "kind": "warn",
          "note": "Behaviour changes at runtime (the duck got injured).",
          "code": "duck.setFly(new CannotFly());",
          "vars": {
            "Fly": "CannotFly (runtime swap)"
          }
        },
        {
          "from": "fly",
          "to": "nofly",
          "label": "fly()",
          "kind": "ok",
          "note": "Same Duck object, new behaviour."
        }
      ]
    }
  ]
};
