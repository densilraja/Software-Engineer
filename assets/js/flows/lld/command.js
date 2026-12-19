FLOWS["lld/command"] = {
  "title": "Editor commands with an undo and redo stack",
  "nodes": [
    {
      "id": "user",
      "label": "User",
      "sub": "types, Ctrl+Z",
      "icon": "⌨️",
      "x": 100,
      "y": 250
    },
    {
      "id": "editor",
      "label": "Editor",
      "sub": "invoker",
      "icon": "📝",
      "x": 360,
      "y": 250
    },
    {
      "id": "cmd",
      "label": "InsertText cmd",
      "sub": "pos 0, \"Hello\"",
      "icon": "📦",
      "w": 170,
      "x": 360,
      "y": 70
    },
    {
      "id": "doc",
      "label": "Document",
      "sub": "receiver",
      "icon": "📄",
      "x": 680,
      "y": 70
    },
    {
      "id": "undo",
      "label": "Undo stack",
      "sub": "",
      "icon": "↩️",
      "x": 680,
      "y": 430
    },
    {
      "id": "redo",
      "label": "Redo stack",
      "sub": "",
      "icon": "↪️",
      "x": 900,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Execute & undo",
      "steps": [
        {
          "from": "user",
          "to": "editor",
          "label": "type \"Hello\"",
          "note": "The UI creates a command object with all parameters.",
          "vars": {
            "Text": "\"\""
          }
        },
        {
          "from": "editor",
          "to": "cmd",
          "label": "run(cmd)",
          "note": "The invoker doesn't know what the command does."
        },
        {
          "from": "cmd",
          "to": "doc",
          "label": "doc.insert(0, \"Hello\")",
          "kind": "ok",
          "note": "Execute() calls the receiver.",
          "vars": {
            "Text": "\"Hello\""
          }
        },
        {
          "from": "editor",
          "to": "undo",
          "label": "push cmd",
          "note": "Executed commands are remembered.",
          "vars": {
            "Undo_stack": "1"
          }
        },
        {
          "from": "user",
          "to": "editor",
          "label": "Ctrl+Z",
          "note": "Undo requested."
        },
        {
          "from": "undo",
          "to": "cmd",
          "label": "pop → undo()",
          "note": "The command knows how to reverse itself."
        },
        {
          "from": "cmd",
          "to": "doc",
          "label": "doc.delete(0, 5)",
          "kind": "warn",
          "note": "Text removed.",
          "vars": {
            "Text": "\"\""
          }
        },
        {
          "from": "editor",
          "to": "redo",
          "label": "push cmd",
          "kind": "ok",
          "note": "Ctrl+Y would execute it again.",
          "vars": {
            "Redo_stack": "1"
          }
        }
      ]
    },
    {
      "name": "Queue",
      "steps": [
        {
          "from": "editor",
          "to": "cmd",
          "label": "save as job",
          "note": "Commands are plain objects, so they can be queued, serialized or scheduled."
        },
        {
          "at": "cmd",
          "label": "executor.submit(runnable)",
          "kind": "ok",
          "note": "Runnable tasks in a thread pool are the same pattern: requests packaged for later execution."
        }
      ]
    }
  ]
};
