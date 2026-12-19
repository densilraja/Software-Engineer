FLOWS["dbms/triggers-cursors"] = {
  "title": "AFTER UPDATE trigger writes an audit row; a cursor loops row by row",
  "nodes": [
    {
      "id": "app",
      "label": "HR app",
      "sub": "UPDATE salary",
      "icon": "🧑‍💼",
      "x": 110,
      "y": 120
    },
    {
      "id": "emp",
      "label": "employee",
      "sub": "row id 42",
      "icon": "🗃️",
      "x": 420,
      "y": 120
    },
    {
      "id": "trg",
      "label": "trg_salary_audit",
      "sub": "AFTER UPDATE FOR EACH ROW",
      "icon": "⚡",
      "w": 220,
      "x": 760,
      "y": 120
    },
    {
      "id": "audit",
      "label": "salary_audit",
      "sub": "old → new, who, when",
      "icon": "📒",
      "w": 180,
      "x": 760,
      "y": 280
    },
    {
      "id": "cur",
      "label": "Cursor c_overdue",
      "sub": "OPEN / FETCH / CLOSE",
      "icon": "🔁",
      "w": 190,
      "x": 420,
      "y": 420
    },
    {
      "id": "inv",
      "label": "invoice rows",
      "sub": "overdue",
      "icon": "🧾",
      "x": 110,
      "y": 420
    },
    {
      "id": "rem",
      "label": "reminder",
      "sub": "inserted",
      "icon": "📨",
      "x": 760,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Trigger",
      "steps": [
        {
          "from": "app",
          "to": "emp",
          "label": "UPDATE salary 80k → 95k",
          "note": "The app only updates the employee.",
          "vars": {
            "Salary": "95k"
          }
        },
        {
          "from": "emp",
          "to": "trg",
          "label": "fires automatically",
          "note": "The database runs the trigger for each changed row, in the same transaction."
        },
        {
          "from": "trg",
          "to": "audit",
          "label": "INSERT (42, 80k, 95k, user, now)",
          "kind": "ok",
          "note": "Audit happens no matter which client made the change.",
          "vars": {
            "Audit_rows": "1"
          }
        },
        {
          "at": "trg",
          "label": "trigger error → whole UPDATE fails",
          "kind": "warn",
          "note": "Keep triggers small and documented, since they're hidden logic.",
          "vars": {
            "Result": "whole UPDATE fails"
          }
        }
      ]
    },
    {
      "name": "Cursor",
      "steps": [
        {
          "from": "cur",
          "to": "inv",
          "label": "OPEN: run query",
          "note": "The cursor holds a pointer into the result set."
        },
        {
          "from": "inv",
          "to": "cur",
          "label": "FETCH row 1",
          "note": "FETCH row 1"
        },
        {
          "from": "cur",
          "to": "rem",
          "label": "INSERT reminder",
          "note": "Process one row…",
          "vars": {
            "Reminders": "1"
          }
        },
        {
          "from": "inv",
          "to": "cur",
          "label": "FETCH row 2 … until %NOTFOUND",
          "kind": "warn",
          "note": "…then the next: slow for big sets.",
          "vars": {
            "Reminders": "many (slow)"
          }
        },
        {
          "from": "inv",
          "to": "rem",
          "label": "set-based INSERT … SELECT",
          "kind": "ok",
          "note": "One statement does all rows at once.",
          "vars": {
            "Statements": "1"
          }
        }
      ]
    }
  ]
};
