FLOWS["spring-boot/validation-exceptions"] = {
  "title": "Invalid input and a domain error, both handled centrally",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "POST /orders",
      "icon": "🧑",
      "x": 90,
      "y": 240
    },
    {
      "id": "ds",
      "label": "DispatcherServlet",
      "sub": "",
      "icon": "🚦",
      "w": 170,
      "x": 320,
      "y": 240
    },
    {
      "id": "validator",
      "label": "Validator",
      "sub": "Hibernate Validator",
      "icon": "✅",
      "w": 170,
      "x": 320,
      "y": 70
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "@Valid body",
      "icon": "🌐",
      "x": 580,
      "y": 120
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "stock check",
      "icon": "⚙️",
      "x": 840,
      "y": 120
    },
    {
      "id": "advice",
      "label": "@RestControllerAdvice",
      "sub": "ApiErrors",
      "icon": "🛡️",
      "w": 200,
      "x": 580,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Validation fails",
      "steps": [
        {
          "from": "client",
          "to": "ds",
          "label": "{ lines: [{ sku: \"A1\", qty: 0 }] }",
          "note": "Qty violates @Min(1).",
          "vars": {
            "Body": "qty 0"
          }
        },
        {
          "from": "ds",
          "to": "validator",
          "label": "validate CreateOrder",
          "note": "@Valid triggers Bean Validation, including nested @Valid lines."
        },
        {
          "from": "validator",
          "to": "ds",
          "label": "1 violation",
          "kind": "err",
          "note": "MethodArgumentNotValidException is thrown before the controller runs.",
          "vars": {
            "Violations": "1"
          }
        },
        {
          "from": "ds",
          "to": "advice",
          "label": "find @ExceptionHandler",
          "note": "The advice has a handler for this exception type."
        },
        {
          "from": "advice",
          "to": "client",
          "label": "400 ProblemDetail + errors[]",
          "kind": "warn",
          "note": "The client gets field-level messages in a standard format.",
          "vars": {
            "Response": "400, \"qty must be at least 1\""
          }
        }
      ]
    },
    {
      "name": "Business error",
      "steps": [
        {
          "from": "client",
          "to": "ds",
          "label": "valid order",
          "note": "Input passes validation.",
          "vars": {
            "Body": "2 x Chicken Biryani"
          }
        },
        {
          "from": "ds",
          "to": "ctrl",
          "label": "create(req)",
          "kind": "ok",
          "note": "The controller runs."
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "placeOrder()",
          "note": "The service checks stock."
        },
        {
          "from": "svc",
          "to": "ctrl",
          "label": "throw OutOfStock(\"A1\")",
          "kind": "err",
          "note": "A domain exception, no HTTP knowledge inside the service.",
          "vars": {
            "Error": "Biryani out of stock"
          }
        },
        {
          "from": "ctrl",
          "to": "advice",
          "label": "propagates",
          "note": "No try/catch needed in the controller."
        },
        {
          "from": "advice",
          "to": "client",
          "label": "409 Conflict: \"A1 out of stock\"",
          "kind": "warn",
          "note": "The advice maps the domain exception to an HTTP status.",
          "vars": {
            "Response": "409 Conflict"
          }
        }
      ]
    }
  ]
};
