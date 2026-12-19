FLOWS["os/deadlocks"] = {
  "title": "Two wallet transfers between Ravi and Priya: lock order vs deadlock",
  "nodes": [
    {
      "id": "ta",
      "label": "Thread A",
      "sub": "transfer X → Y",
      "icon": "🧵",
      "w": 160,
      "x": 130,
      "y": 110
    },
    {
      "id": "tb",
      "label": "Thread B",
      "sub": "transfer Y → X",
      "icon": "🧵",
      "w": 160,
      "x": 130,
      "y": 400
    },
    {
      "id": "lx",
      "label": "Lock X",
      "sub": "account 101",
      "icon": "🔒",
      "x": 500,
      "y": 110
    },
    {
      "id": "ly",
      "label": "Lock Y",
      "sub": "account 202",
      "icon": "🔒",
      "x": 500,
      "y": 400
    },
    {
      "id": "detector",
      "label": "Deadlock detector",
      "sub": "wait-for graph",
      "icon": "🔍",
      "w": 180,
      "x": 840,
      "y": 255
    }
  ],
  "scenarios": [
    {
      "name": "Lock ordering",
      "steps": [
        {
          "at": "ta",
          "label": "rule: lock lower id first",
          "note": "Both threads lock account 101 (X) before 202 (Y), whatever the transfer direction.",
          "vars": {
            "Rule": "lock wallet 101 before 202"
          }
        },
        {
          "from": "ta",
          "to": "lx",
          "label": "lock X ✓",
          "kind": "ok",
          "note": "A gets X.",
          "vars": {
            "A_holds": "101"
          }
        },
        {
          "from": "tb",
          "to": "lx",
          "label": "lock X… wait",
          "kind": "warn",
          "note": "B also wants X first, so it waits without holding anything.",
          "vars": {
            "B_waiting": "101"
          }
        },
        {
          "from": "ta",
          "to": "ly",
          "label": "lock Y ✓ → transfer → unlock",
          "kind": "ok",
          "note": "A completes.",
          "vars": {
            "A": "₹200 sent, unlocked"
          }
        },
        {
          "from": "tb",
          "to": "ly",
          "label": "X ✓ then Y ✓",
          "kind": "ok",
          "note": "No circular wait is possible, so no deadlock.",
          "vars": {
            "B": "done",
            "Deadlock": "none"
          }
        }
      ]
    },
    {
      "name": "Deadlock",
      "steps": [
        {
          "from": "ta",
          "to": "lx",
          "label": "lock X ✓",
          "kind": "ok",
          "note": "A holds X.",
          "vars": {
            "A_holds": "101"
          }
        },
        {
          "from": "tb",
          "to": "ly",
          "label": "lock Y ✓",
          "kind": "ok",
          "note": "B holds Y.",
          "vars": {
            "B_holds": "202"
          }
        },
        {
          "from": "ta",
          "to": "ly",
          "label": "lock Y… wait",
          "kind": "warn",
          "note": "A holds X and waits for Y (hold and wait).",
          "vars": {
            "A_waits": "202"
          }
        },
        {
          "from": "tb",
          "to": "lx",
          "label": "lock X… wait",
          "kind": "err",
          "note": "B holds Y and waits for X: circular wait.",
          "vars": {
            "B_waits": "101",
            "State": "deadlock"
          }
        },
        {
          "from": "detector",
          "to": "ta",
          "label": "cycle A→B→A found",
          "note": "A detector (e.g.",
          "vars": {
            "Cycle": "found"
          }
        },
        {
          "from": "detector",
          "to": "tb",
          "label": "abort B (victim)",
          "kind": "warn",
          "note": "B is rolled back, releasing Y; A finishes and B retries.",
          "vars": {
            "B": "rolled back, retries"
          }
        }
      ]
    }
  ]
};
