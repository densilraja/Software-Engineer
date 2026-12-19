FLOWS["lld/memento"] = {
  "title": "Undo with saved snapshots",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "Ctrl+Z",
      "icon": "🧑",
      "x": 110,
      "y": 260
    },
    {
      "id": "editor",
      "label": "Editor",
      "sub": "originator",
      "icon": "📝",
      "x": 400,
      "y": 260,
      "w": 150
    },
    {
      "id": "hist",
      "label": "History",
      "sub": "caretaker: stack",
      "icon": "🗃️",
      "x": 750,
      "y": 260,
      "w": 170
    },
    {
      "id": "m1",
      "label": "Snapshot #1",
      "sub": "\"Hello\"",
      "icon": "📸",
      "x": 750,
      "y": 90,
      "w": 150
    },
    {
      "id": "m2",
      "label": "Snapshot #2",
      "sub": "\"Hello world\"",
      "icon": "📸",
      "x": 750,
      "y": 430,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Type and undo",
      "steps": [
        {
          "from": "user",
          "to": "editor",
          "label": "type \"Hello\"",
          "note": "The editor holds the current text and cursor.",
          "vars": {
            "Text": "\"Hello\""
          }
        },
        {
          "from": "editor",
          "to": "m1",
          "label": "save()",
          "kind": "ok",
          "note": "Before the next change, the editor creates a snapshot of its own state."
        },
        {
          "from": "m1",
          "to": "hist",
          "label": "push",
          "note": "History stores snapshots but cannot read or change what is inside them.",
          "vars": {
            "History": "1 snapshot"
          }
        },
        {
          "from": "user",
          "to": "editor",
          "label": "type \" world\"",
          "note": "Another change, another snapshot.",
          "vars": {
            "Text": "\"Hello world\""
          }
        },
        {
          "from": "editor",
          "to": "m2",
          "label": "save()",
          "kind": "ok",
          "note": "Snapshot #2 is pushed too.",
          "vars": {
            "History": "2 snapshots"
          }
        },
        {
          "from": "user",
          "to": "hist",
          "label": "undo",
          "kind": "warn",
          "note": "The user presses Ctrl+Z. History pops the latest snapshot."
        },
        {
          "from": "hist",
          "to": "editor",
          "label": "restore(#1)",
          "kind": "ok",
          "note": "The editor restores itself from the snapshot. Its private fields were never exposed to History.",
          "vars": {
            "Text": "\"Hello\""
          }
        }
      ]
    }
  ]
};
