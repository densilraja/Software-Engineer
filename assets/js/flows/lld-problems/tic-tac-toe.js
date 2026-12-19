FLOWS["lld-problems/tic-tac-toe"] = {
  "title": "Moves and an O(1) win check",
  "nodes": [
    {
      "id": "x",
      "label": "Player X",
      "sub": "",
      "icon": "❌",
      "x": 100,
      "y": 130
    },
    {
      "id": "o",
      "label": "Player O",
      "sub": "",
      "icon": "⭕",
      "x": 100,
      "y": 380
    },
    {
      "id": "game",
      "label": "Game",
      "sub": "turns, status",
      "icon": "🎮",
      "x": 360,
      "y": 250,
      "w": 130
    },
    {
      "id": "board",
      "label": "Board",
      "sub": "n × n cells",
      "icon": "#️⃣",
      "x": 620,
      "y": 120,
      "w": 130
    },
    {
      "id": "count",
      "label": "Counters",
      "sub": "rows, cols, diagonals",
      "icon": "🧮",
      "x": 620,
      "y": 390,
      "w": 190
    },
    {
      "id": "result",
      "label": "Result",
      "sub": "WIN / DRAW",
      "icon": "🏆",
      "x": 890,
      "y": 250,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "X wins",
      "steps": [
        {
          "from": "x",
          "to": "game",
          "label": "move(0,0)",
          "note": "The game checks it's X's turn and the cell is empty."
        },
        {
          "from": "game",
          "to": "board",
          "label": "place X",
          "kind": "ok",
          "note": "The board records the mark.",
          "vars": {
            "Board": "X at 0,0"
          }
        },
        {
          "from": "game",
          "to": "count",
          "label": "row0+1, col0+1, diag+1",
          "note": "Instead of scanning the board, keep counters: +1 for X, -1 for O.",
          "vars": {
            "row0": "1",
            "col0": "1",
            "diag": "1"
          }
        },
        {
          "from": "o",
          "to": "game",
          "label": "move(1,1)",
          "note": "Turns alternate."
        },
        {
          "from": "count",
          "to": "result",
          "label": "row0 = +3",
          "kind": "ok",
          "note": "When any counter reaches +n or -n, that player wins. Each move is O(1).",
          "vars": {
            "row0": "3",
            "Winner": "X"
          }
        },
        {
          "at": "game",
          "label": "9 moves, no winner",
          "kind": "warn",
          "note": "If the board fills with no winner it's a draw.",
          "vars": {
            "Draw": "if 9 moves, no winner"
          }
        }
      ]
    }
  ]
};
