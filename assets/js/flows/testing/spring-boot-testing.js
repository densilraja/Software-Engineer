FLOWS["testing/spring-boot-testing"] = {
  "title": "Spring Boot test slice with MockMvc",
  "nodes": [
    {
      "id": "mvc",
      "label": "MockMvc",
      "sub": "simulated HTTP",
      "icon": "📨",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@Valid + Jackson",
      "icon": "🖥️",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "@MockitoBean",
      "icon": "🎭",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Valid request",
      "steps": [
        {
          "from": "mvc",
          "to": "ctrl",
          "label": "POST /orders",
          "note": "MockMvc sends a simulated HTTP request through DispatcherServlet.",
          "vars": {
            "Request": "POST /orders (2 Biryani)"
          }
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "create()",
          "note": "Controller delegates to the mocked service bean.",
          "vars": {
            "Service": "mock"
          }
        },
        {
          "from": "ctrl",
          "to": "mvc",
          "label": "201 Created",
          "kind": "ok",
          "note": "MockMvc asserts status code and JSON body.",
          "vars": {
            "Status": "201"
          }
        }
      ]
    },
    {
      "name": "Validation error",
      "steps": [
        {
          "from": "mvc",
          "to": "ctrl",
          "label": "POST {}",
          "note": "Missing required fields trigger @Valid.",
          "vars": {
            "Request": "empty body"
          }
        },
        {
          "from": "ctrl",
          "to": "mvc",
          "label": "400 Bad Request",
          "kind": "err",
          "note": "@ControllerAdvice returns 400 without calling OrderService.",
          "vars": {
            "Status": "400",
            "Service_calls": "0"
          }
        }
      ]
    }
  ]
};
