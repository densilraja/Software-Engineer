FLOWS["api-design/error-responses"] = {
  "title": "Centralized @ControllerAdvice",
  "nodes": [
    {
      "id": "c",
      "label": "Client",
      "sub": "bad email",
      "icon": "💻",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@Valid fails",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "adv",
      "label": "Advice",
      "sub": "ProblemDetail",
      "icon": "🛡️",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Structured 400",
      "steps": [
        {
          "from": "c",
          "to": "ctrl",
          "label": "POST /users",
          "note": "Invalid email triggers MethodArgumentNotValidException."
        },
        {
          "from": "ctrl",
          "to": "adv",
          "label": "throw",
          "kind": "err",
          "note": "Global handler catches the exception."
        },
        {
          "from": "adv",
          "to": "c",
          "label": "400 ProblemDetail",
          "kind": "ok",
          "note": "Consistent JSON envelope + traceId returned."
        }
      ]
    }
  ]
};
