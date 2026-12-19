FLOWS["lld-problems/course-registration"] = {
  "title": "Registering for a course section",
  "nodes": [
    {
      "id": "student",
      "label": "Student",
      "sub": "Semester 5",
      "icon": "🧑‍🎓",
      "x": 100,
      "y": 250
    },
    {
      "id": "svc",
      "label": "RegistrationService",
      "sub": "checks",
      "icon": "🗂️",
      "x": 360,
      "y": 250,
      "w": 200
    },
    {
      "id": "prereq",
      "label": "Prerequisites",
      "sub": "DBMS needs DS",
      "icon": "📚",
      "x": 680,
      "y": 70,
      "w": 160
    },
    {
      "id": "clash",
      "label": "Timetable",
      "sub": "no clash",
      "icon": "🕘",
      "x": 680,
      "y": 200,
      "w": 150
    },
    {
      "id": "section",
      "label": "Section A",
      "sub": "60 / 60 seats",
      "icon": "🏫",
      "x": 680,
      "y": 340,
      "w": 150
    },
    {
      "id": "wait",
      "label": "Waitlist",
      "sub": "FIFO",
      "icon": "⏳",
      "x": 900,
      "y": 440,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Register",
      "steps": [
        {
          "from": "student",
          "to": "svc",
          "label": "register CS301-A",
          "note": "A student picks a section."
        },
        {
          "from": "svc",
          "to": "prereq",
          "label": "completed CS201?",
          "kind": "ok",
          "note": "Prerequisites must be passed.",
          "vars": {
            "Prereq": "passed"
          }
        },
        {
          "from": "svc",
          "to": "clash",
          "label": "time clash?",
          "kind": "ok",
          "note": "The section's slots must not overlap the student's other sections.",
          "vars": {
            "Clash": "none"
          }
        },
        {
          "from": "svc",
          "to": "section",
          "label": "take seat",
          "kind": "warn",
          "note": "Seats are taken atomically. This section is full.",
          "vars": {
            "Seats_left": "0"
          }
        },
        {
          "from": "section",
          "to": "wait",
          "label": "add to waitlist #4",
          "note": "Full sections put the student on a FIFO waitlist.",
          "vars": {
            "Waitlist": "#4"
          }
        },
        {
          "from": "wait",
          "to": "student",
          "label": "seat freed → enrolled",
          "kind": "ok",
          "note": "When someone drops, the first waitlisted student is enrolled automatically (if still eligible).",
          "vars": {
            "Status": "enrolled"
          }
        }
      ]
    }
  ]
};
