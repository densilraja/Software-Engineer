FLOWS["api-design/error-responses"] = {
  "title": "Ravi enters a bad phone number at signup",
  "nodes": [
    {
      "id": "c",
      "label": "Ravi's app",
      "sub": "signup",
      "icon": "📱",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "ctrl",
      "label": "UserController",
      "sub": "@Valid fails",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "adv",
      "label": "@RestControllerAdvice",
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
          "label": "POST /users phone=98765",
          "note": "Only 5 digits, so @Valid fails.",
          "vars": {
            "Status": "-"
          }
        },
        {
          "from": "ctrl",
          "to": "adv",
          "label": "MethodArgumentNotValidException",
          "note": "One global handler catches it."
        },
        {
          "from": "adv",
          "to": "c",
          "label": "400 ProblemDetail",
          "note": "Same JSON shape for every error: title, detail, field \"phone: must be 10 digits\", and a traceId. The app shows the message under the field.",
          "kind": "ok",
          "vars": {
            "Status": "400"
          }
        }
      ]
    }
  ]
};
