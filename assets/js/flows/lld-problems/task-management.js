FLOWS["lld-problems/task-management"] = {
  "title": "Creating, assigning and finishing a task",
  "nodes": [
    {
      "id": "lead",
      "label": "Team lead",
      "sub": "User",
      "icon": "🧑‍💼",
      "x": 100,
      "y": 120
    },
    {
      "id": "svc",
      "label": "TaskService",
      "sub": "create, assign, search",
      "icon": "🗂️",
      "x": 380,
      "y": 250,
      "w": 190
    },
    {
      "id": "task",
      "label": "Task #57",
      "sub": "HIGH, due Fri",
      "icon": "📌",
      "x": 680,
      "y": 120,
      "w": 150
    },
    {
      "id": "dev",
      "label": "Developer",
      "sub": "assignee",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 400
    },
    {
      "id": "notify",
      "label": "Notifier",
      "sub": "observer",
      "icon": "🔔",
      "x": 680,
      "y": 400,
      "w": 140
    },
    {
      "id": "hist",
      "label": "Activity log",
      "sub": "who changed what",
      "icon": "📜",
      "x": 900,
      "y": 260,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Task lifecycle",
      "steps": [
        {
          "from": "lead",
          "to": "svc",
          "label": "create(title, HIGH, due)",
          "note": "A task is created with priority and due date."
        },
        {
          "from": "svc",
          "to": "task",
          "label": "status TODO",
          "kind": "ok",
          "note": "It starts in TODO.",
          "vars": {
            "Status": "TODO"
          }
        },
        {
          "from": "svc",
          "to": "notify",
          "label": "assigned to dev",
          "note": "Assigning notifies the assignee."
        },
        {
          "from": "notify",
          "to": "dev",
          "label": "🔔 you have a task",
          "kind": "ok",
          "note": "Email, push or in-app, chosen by the user's preferences.",
          "vars": {
            "Dev": "notified"
          }
        },
        {
          "from": "dev",
          "to": "svc",
          "label": "move to IN_PROGRESS → DONE",
          "note": "Only allowed transitions are accepted.",
          "vars": {
            "Status": "DONE"
          }
        },
        {
          "from": "svc",
          "to": "hist",
          "label": "record change",
          "kind": "ok",
          "note": "Every change is logged for history and audits.",
          "vars": {
            "History": "3 changes"
          }
        }
      ]
    }
  ]
};
