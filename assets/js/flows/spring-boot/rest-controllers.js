FLOWS["spring-boot/rest-controllers"] = {
  "title": "POST /api/orders through the Spring MVC pipeline",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "JSON body",
      "icon": "🧑",
      "x": 90,
      "y": 240
    },
    {
      "id": "filters",
      "label": "Filter chain",
      "sub": "security, CORS",
      "icon": "🧱",
      "x": 300,
      "y": 240
    },
    {
      "id": "ds",
      "label": "DispatcherServlet",
      "sub": "front controller",
      "icon": "🚦",
      "w": 180,
      "x": 520,
      "y": 240
    },
    {
      "id": "mapping",
      "label": "HandlerMapping",
      "sub": "POST /api/orders",
      "icon": "🗺️",
      "w": 170,
      "x": 520,
      "y": 70
    },
    {
      "id": "jackson",
      "label": "Jackson converter",
      "sub": "JSON ⇄ Java",
      "icon": "🔄",
      "w": 170,
      "x": 520,
      "y": 430
    },
    {
      "id": "ctrl",
      "label": "OrderController",
      "sub": "create()",
      "icon": "🌐",
      "w": 170,
      "x": 800,
      "y": 160
    },
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "business logic",
      "icon": "⚙️",
      "w": 170,
      "x": 800,
      "y": 340
    }
  ],
  "scenarios": [
    {
      "name": "Create order",
      "steps": [
        {
          "from": "client",
          "to": "filters",
          "label": "POST /api/orders",
          "note": "A Tomcat worker thread picks up the request; servlet filters run first.",
          "vars": {
            "Request": "POST /api/orders (Ravi)"
          }
        },
        {
          "from": "filters",
          "to": "ds",
          "label": "authenticated",
          "kind": "ok",
          "note": "Spring Security's filters have set the user.",
          "vars": {
            "User": "Ravi"
          }
        },
        {
          "from": "ds",
          "to": "mapping",
          "label": "which handler?",
          "note": "Path + HTTP method select OrderController#create.",
          "vars": {
            "Handler": "OrderController#create"
          }
        },
        {
          "from": "ds",
          "to": "jackson",
          "label": "@RequestBody → CreateOrder",
          "note": "The message converter deserializes JSON; @Valid then validates it.",
          "vars": {
            "Body": "2 x Chicken Biryani"
          }
        },
        {
          "from": "ds",
          "to": "ctrl",
          "label": "create(req)",
          "note": "Arguments are resolved and the method is invoked."
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "service.create(req)",
          "kind": "ok",
          "note": "The controller delegates; logic lives in the service.",
          "vars": {
            "Order": "48213 created"
          }
        },
        {
          "from": "ds",
          "to": "jackson",
          "label": "OrderDto → JSON",
          "note": "The return value is serialized."
        },
        {
          "from": "ds",
          "to": "client",
          "label": "201 Created + Location",
          "kind": "ok",
          "note": "ResponseEntity.created(...) sets the status and Location header.",
          "vars": {
            "Response": "201, Location /api/orders/48213"
          }
        }
      ]
    },
    {
      "name": "Not found",
      "steps": [
        {
          "from": "client",
          "to": "ds",
          "label": "GET /api/orders/999",
          "note": "A request for a missing order.",
          "vars": {
            "Request": "GET /api/orders/999"
          }
        },
        {
          "from": "ds",
          "to": "ctrl",
          "label": "get(999)",
          "note": "The handler is called."
        },
        {
          "from": "svc",
          "to": "ctrl",
          "label": "throws OrderNotFound",
          "kind": "err",
          "note": "The service throws a domain exception.",
          "vars": {
            "Error": "order 999 not found"
          }
        },
        {
          "from": "ds",
          "to": "client",
          "label": "404 ProblemDetail",
          "kind": "warn",
          "note": "An @ExceptionHandler in @ControllerAdvice maps it to a clean 404 response.",
          "vars": {
            "Response": "404"
          }
        }
      ]
    }
  ]
};
