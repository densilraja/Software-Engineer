FLOWS["lld-problems/cricinfo"] = {
  "title": "One ball updating the live scorecard",
  "nodes": [
    {
      "id": "scorer",
      "label": "Scorer app",
      "sub": "records each ball",
      "icon": "🧑‍⚖️",
      "x": 100,
      "y": 250,
      "w": 150
    },
    {
      "id": "match",
      "label": "Match",
      "sub": "IND vs AUS",
      "icon": "🏏",
      "x": 340,
      "y": 90,
      "w": 140
    },
    {
      "id": "innings",
      "label": "Innings",
      "sub": "IND 156/3",
      "icon": "📋",
      "x": 340,
      "y": 400,
      "w": 140
    },
    {
      "id": "over",
      "label": "Over 18",
      "sub": "balls[]",
      "icon": "⚪",
      "x": 600,
      "y": 400,
      "w": 130
    },
    {
      "id": "stats",
      "label": "Player stats",
      "sub": "batter, bowler",
      "icon": "📊",
      "x": 600,
      "y": 90,
      "w": 150
    },
    {
      "id": "fans",
      "label": "Scorecard + commentary",
      "sub": "observers",
      "icon": "📱",
      "x": 880,
      "y": 250,
      "w": 220
    }
  ],
  "scenarios": [
    {
      "name": "Record a ball",
      "steps": [
        {
          "from": "scorer",
          "to": "match",
          "label": "ball: Kohli, 4 runs",
          "note": "The scorer enters what happened on the ball.",
          "vars": {
            "Ball": "Kohli 4 runs"
          }
        },
        {
          "from": "match",
          "to": "innings",
          "label": "current innings",
          "note": "The match knows which innings is in progress."
        },
        {
          "from": "innings",
          "to": "over",
          "label": "add ball 17.3",
          "kind": "ok",
          "note": "The ball is added to the current over; legal balls count towards six.",
          "vars": {
            "Over": "17.3"
          }
        },
        {
          "from": "over",
          "to": "stats",
          "label": "update batter + bowler",
          "kind": "ok",
          "note": "Batter runs and balls, bowler runs conceded, team total and run rate update.",
          "vars": {
            "Score": "152/3",
            "Kohli": "74 (51)"
          }
        },
        {
          "from": "stats",
          "to": "fans",
          "label": "BallRecorded event",
          "kind": "ok",
          "note": "Scorecard, commentary and push notifications all observe the event.",
          "vars": {
            "Updated": "scorecard, commentary, push"
          }
        },
        {
          "at": "over",
          "label": "wide: not a legal ball",
          "kind": "warn",
          "note": "Wides and no-balls add a run but don't count as one of the six balls.",
          "vars": {
            "Wide": "+1 run, ball not counted"
          }
        }
      ]
    }
  ]
};
