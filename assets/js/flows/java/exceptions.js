FLOWS["java/exceptions"] = {
  "title": "Ravi opens an old order that's missing: exception up the stack",
  "nodes": [
    {
      "id": "client",
      "label": "HTTP request",
      "sub": "GET /orders/42",
      "icon": "🌐",
      "w": 160,
      "x": 110,
      "y": 460
    },
    {
      "id": "controller",
      "label": "OrderController",
      "sub": "getOrder()",
      "icon": "🎮",
      "w": 190,
      "x": 415,
      "y": 440
    },
    {
      "id": "service",
      "label": "OrderService",
      "sub": "load(42)",
      "icon": "🧩",
      "w": 180,
      "x": 415,
      "y": 300
    },
    {
      "id": "repo",
      "label": "FileRepository",
      "sub": "Files.readString()",
      "icon": "📂",
      "w": 190,
      "x": 415,
      "y": 160
    },
    {
      "id": "disk",
      "label": "Disk",
      "sub": "orders/42.json missing",
      "icon": "💽",
      "w": 190,
      "x": 415,
      "y": 60,
      "h": 50
    },
    {
      "id": "catch",
      "label": "catch block",
      "sub": "NoSuchFileException",
      "icon": "🥅",
      "w": 190,
      "x": 780,
      "y": 230
    },
    {
      "id": "finally",
      "label": "finally",
      "sub": "always runs",
      "icon": "🧹",
      "w": 150,
      "x": 780,
      "y": 360
    },
    {
      "id": "advice",
      "label": "@ControllerAdvice",
      "sub": "maps to HTTP",
      "icon": "🚑",
      "w": 180,
      "x": 780,
      "y": 470
    }
  ],
  "scenarios": [
    {
      "name": "Throw → catch → translate",
      "steps": [
        {
          "from": "client",
          "to": "controller",
          "label": "request",
          "note": "A request arrives and calls down the stack: controller → service → repository.",
          "vars": {
            "Request": "GET /orders/48213"
          }
        },
        {
          "from": "controller",
          "to": "service",
          "label": "load(48213)",
          "note": "The service tries to read the order.",
          "code": "try {\n  return repo.read(id);\n} catch (NoSuchFileException e) {\n  throw new OrderNotFoundException(id, e);\n} finally {\n  metrics.increment(\"order.load\");\n}"
        },
        {
          "from": "service",
          "to": "repo",
          "label": "read(48213)",
          "note": "The repository asks the file system."
        },
        {
          "from": "repo",
          "to": "disk",
          "label": "readString()",
          "note": "The file does not exist."
        },
        {
          "from": "disk",
          "to": "repo",
          "label": "throw NoSuchFileException",
          "kind": "err",
          "note": "A checked IOException subtype is thrown.",
          "vars": {
            "Thrown": "NoSuchFileException"
          }
        },
        {
          "from": "repo",
          "to": "service",
          "label": "propagates",
          "kind": "err",
          "note": "FileRepository has no catch, so the exception travels to its caller (it declared throws IOException)."
        },
        {
          "from": "service",
          "to": "catch",
          "label": "matching catch",
          "kind": "warn",
          "note": "The service's catch for NoSuchFileException matches (catch blocks are checked top-down, most specific first)."
        },
        {
          "from": "catch",
          "to": "finally",
          "label": "throw OrderNotFoundException(48213, e)",
          "kind": "err",
          "note": "It translates to a domain exception and keeps the original as the cause.",
          "vars": {
            "Thrown": "OrderNotFoundException"
          }
        },
        {
          "at": "finally",
          "label": "metrics++",
          "note": "Finally always runs: success, exception or return.",
          "vars": {
            "Errors_metric": "1"
          }
        },
        {
          "from": "finally",
          "to": "controller",
          "label": "propagates",
          "kind": "err",
          "note": "The new unchecked exception continues up; the controller doesn't catch it."
        },
        {
          "from": "controller",
          "to": "advice",
          "label": "handled centrally",
          "kind": "warn",
          "note": "Spring routes it to the @ExceptionHandler for OrderNotFoundException."
        },
        {
          "from": "advice",
          "to": "client",
          "label": "404 Not Found",
          "kind": "ok",
          "note": "The client gets a clean 404 ProblemDetail instead of a stack trace.",
          "vars": {
            "Response": "404"
          }
        }
      ]
    },
    {
      "name": "Unhandled",
      "steps": [
        {
          "from": "repo",
          "to": "service",
          "label": "NullPointerException",
          "kind": "err",
          "note": "A bug throws an unchecked exception nobody expects.",
          "vars": {
            "Thrown": "NullPointerException"
          }
        },
        {
          "from": "service",
          "to": "controller",
          "label": "no catch",
          "kind": "err",
          "note": "It propagates through every frame without a matching catch."
        },
        {
          "from": "controller",
          "to": "client",
          "label": "500 Internal Server Error",
          "kind": "err",
          "note": "In a web app the framework returns 500 and logs the stack trace; in a plain program the thread dies.",
          "vars": {
            "Response": "500"
          }
        }
      ]
    }
  ]
};
