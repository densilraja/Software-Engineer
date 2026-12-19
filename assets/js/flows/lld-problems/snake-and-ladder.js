FLOWS["lld-problems/snake-and-ladder"] = {
  "title": "A turn in Snake and Ladder",
  "nodes": [
    {
      "id": "queue",
      "label": "Turn queue",
      "sub": "Asha → Ravi → Meena",
      "icon": "🔁",
      "x": 120,
      "y": 250,
      "w": 190
    },
    {
      "id": "dice",
      "label": "Dice",
      "sub": "1-6",
      "icon": "🎲",
      "x": 380,
      "y": 100,
      "w": 110
    },
    {
      "id": "board",
      "label": "Board",
      "sub": "100 cells, jumps map",
      "icon": "🐍",
      "x": 380,
      "y": 400,
      "w": 170
    },
    {
      "id": "ladder",
      "label": "Ladder 4 → 25",
      "sub": "",
      "icon": "🪜",
      "x": 680,
      "y": 100,
      "w": 160
    },
    {
      "id": "snake",
      "label": "Snake 62 → 19",
      "sub": "",
      "icon": "🐍",
      "x": 680,
      "y": 400,
      "w": 160
    },
    {
      "id": "win",
      "label": "Reached 100",
      "sub": "winner",
      "icon": "🏆",
      "x": 900,
      "y": 250,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Turns",
      "steps": [
        {
          "from": "queue",
          "to": "dice",
          "label": "Asha rolls 3",
          "note": "The player at the front of the queue rolls."
        },
        {
          "from": "dice",
          "to": "board",
          "label": "1 → 4",
          "note": "The board moves her token.",
          "vars": {
            "Asha": "4"
          }
        },
        {
          "from": "board",
          "to": "ladder",
          "label": "ladder at 4",
          "kind": "ok",
          "note": "A jumps map says 4 → 25, so she climbs.",
          "vars": {
            "Asha": "25 (ladder)"
          }
        },
        {
          "from": "queue",
          "to": "dice",
          "label": "Ravi rolls 5",
          "note": "Asha goes to the back of the queue; Ravi plays.",
          "vars": {
            "Turn": "Ravi"
          }
        },
        {
          "from": "board",
          "to": "snake",
          "label": "lands on 62 → 19",
          "kind": "err",
          "note": "Snakes are in the same jumps map, just pointing down.",
          "vars": {
            "Ravi": "19 (snake)"
          }
        },
        {
          "from": "board",
          "to": "win",
          "label": "exact 100 wins",
          "kind": "ok",
          "note": "A roll that would go past 100 doesn't move the token. Reaching exactly 100 wins.",
          "vars": {
            "Rule": "exact 100"
          }
        }
      ]
    }
  ]
};
