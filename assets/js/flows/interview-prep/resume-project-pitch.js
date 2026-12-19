FLOWS["interview-prep/resume-project-pitch"] = {
  "title": "From job post to shortlisted",
  "nodes": [
    {
      "id": "jd",
      "label": "Job description",
      "sub": "Java, Spring, Kafka",
      "icon": "📄",
      "x": 120,
      "y": 260
    },
    {
      "id": "cv",
      "label": "Resume",
      "sub": "1 page",
      "icon": "🧾",
      "x": 360,
      "y": 260
    },
    {
      "id": "ats",
      "label": "ATS filter",
      "sub": "keywords",
      "icon": "🤖",
      "x": 600,
      "y": 120
    },
    {
      "id": "rec",
      "label": "Recruiter",
      "sub": "10 second scan",
      "icon": "👀",
      "x": 600,
      "y": 400
    },
    {
      "id": "call",
      "label": "Interview",
      "sub": "project deep dive",
      "icon": "🎤",
      "x": 850,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Apply",
      "steps": [
        {
          "from": "jd",
          "to": "cv",
          "label": "tailor",
          "note": "Same facts, reordered to match the post.",
          "vars": {
            "Keywords_matched": "9 of 10"
          }
        },
        {
          "from": "cv",
          "to": "ats",
          "label": "parse",
          "note": "Single column, plain headings, parses cleanly.",
          "vars": {
            "ATS": "passed"
          }
        },
        {
          "from": "ats",
          "to": "rec",
          "label": "scan",
          "note": "Summary, skills, first bullet with a number.",
          "vars": {
            "Scan_time": "10 s"
          }
        },
        {
          "from": "rec",
          "to": "call",
          "label": "shortlisted",
          "note": "\"Built idempotent payment API... 0 duplicates\" got attention.",
          "kind": "ok",
          "vars": {
            "Status": "interview booked"
          }
        },
        {
          "from": "call",
          "to": "cv",
          "label": "\"tell me about this project\"",
          "note": "The 2-minute pitch starts here.",
          "code": "Verb + what you built + how + measurable result\n\"Cut order API p95 from 900 ms to 180 ms by adding a composite index and Redis cache.\"",
          "lang": "text"
        }
      ]
    }
  ]
};
