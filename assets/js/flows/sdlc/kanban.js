FLOWS["sdlc/kanban"] = {
  "title": "A WIP limit exposing a review bottleneck",
  "nodes": [
    {
      "id": "backlog",
      "label": "Ready",
      "sub": "WIP 5",
      "icon": "📥",
      "x": 100,
      "y": 250
    },
    {
      "id": "dev",
      "label": "In progress",
      "sub": "WIP 3",
      "icon": "💻",
      "x": 320,
      "y": 250
    },
    {
      "id": "review",
      "label": "Code review",
      "sub": "WIP 2 (full!)",
      "icon": "👀",
      "w": 160,
      "x": 540,
      "y": 250
    },
    {
      "id": "test",
      "label": "Testing",
      "sub": "WIP 2",
      "icon": "🧪",
      "x": 760,
      "y": 250
    },
    {
      "id": "done",
      "label": "Done",
      "sub": "throughput/week",
      "icon": "✅",
      "x": 900,
      "y": 440
    },
    {
      "id": "devA",
      "label": "Developer A",
      "sub": "finished coding",
      "icon": "🧑‍💻",
      "w": 160,
      "x": 320,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Flow",
      "steps": [
        {
          "from": "backlog",
          "to": "dev",
          "label": "pull #41",
          "note": "Work is pulled when there's capacity, not pushed.",
          "vars": {
            "In_progress": "#41"
          }
        },
        {
          "from": "dev",
          "to": "review",
          "label": "#38 ready for review",
          "note": "Review is already at its limit of 2."
        },
        {
          "at": "review",
          "label": "WIP limit reached",
          "kind": "warn",
          "note": "#38 can't enter: the bottleneck becomes visible on the board.",
          "vars": {
            "Review": "2 of 2 (full)"
          }
        },
        {
          "from": "devA",
          "to": "backlog",
          "label": "start new item?",
          "kind": "err",
          "note": "Starting more work would just grow the queue."
        },
        {
          "from": "devA",
          "to": "review",
          "label": "help review #35",
          "kind": "ok",
          "note": "Stop starting, start finishing.",
          "vars": {
            "Reviewing": "#35"
          }
        },
        {
          "from": "review",
          "to": "test",
          "label": "#35 approved",
          "kind": "ok",
          "note": "Space opens up.",
          "vars": {
            "Testing": "#35"
          }
        },
        {
          "from": "test",
          "to": "done",
          "label": "#33 delivered",
          "kind": "ok",
          "note": "Cycle time drops when WIP is limited (Little's Law).",
          "vars": {
            "Cycle_time": "4 days (was 7)"
          }
        }
      ]
    }
  ]
};
