FLOWS["lld-problems/chess"] = {
  "title": "Validating a chess move",
  "nodes": [
    {
      "id": "player",
      "label": "White",
      "sub": "e2 → e4",
      "icon": "♔",
      "x": 100,
      "y": 250
    },
    {
      "id": "game",
      "label": "Game",
      "sub": "turn, status",
      "icon": "🎮",
      "x": 330,
      "y": 250,
      "w": 130
    },
    {
      "id": "piece",
      "label": "Piece.canMove()",
      "sub": "Pawn rules",
      "icon": "♙",
      "x": 600,
      "y": 90,
      "w": 170
    },
    {
      "id": "board",
      "label": "Board",
      "sub": "8×8 squares",
      "icon": "⬛",
      "x": 600,
      "y": 250,
      "w": 130
    },
    {
      "id": "check",
      "label": "King safe?",
      "sub": "simulate move",
      "icon": "🛡️",
      "x": 600,
      "y": 410,
      "w": 150
    },
    {
      "id": "history",
      "label": "Move history",
      "sub": "PGN, undo",
      "icon": "📜",
      "x": 880,
      "y": 250,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Make a move",
      "steps": [
        {
          "from": "player",
          "to": "game",
          "label": "move e2 e4",
          "note": "The game checks it's White's turn and there is a white piece on e2.",
          "vars": {
            "Turn": "White"
          }
        },
        {
          "from": "game",
          "to": "piece",
          "label": "pawn rule",
          "kind": "ok",
          "note": "Each piece class knows its own movement: a pawn may move two squares from its start rank.",
          "vars": {
            "Pawn": "2 squares ok"
          }
        },
        {
          "from": "piece",
          "to": "board",
          "label": "path clear?",
          "kind": "ok",
          "note": "Sliding moves need empty squares in between."
        },
        {
          "from": "game",
          "to": "check",
          "label": "would own king be in check?",
          "note": "The move is simulated; if it leaves your own king attacked, it is illegal.",
          "vars": {
            "Own_king_safe": "yes"
          }
        },
        {
          "from": "game",
          "to": "history",
          "label": "record 1. e4",
          "kind": "ok",
          "note": "The move is recorded and the turn passes to Black.",
          "vars": {
            "Moves": "1. e4",
            "Turn": "Black"
          }
        },
        {
          "at": "check",
          "label": "no legal moves + in check",
          "kind": "err",
          "note": "If the side to move is in check with no legal moves, it's checkmate; without check, stalemate."
        }
      ]
    }
  ]
};
