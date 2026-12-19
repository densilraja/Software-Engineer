FLOWS["spring-boot/ioc-di"] = {
  "title": "The container scans, builds the graph and injects beans",
  "nodes": [
    {
      "id": "main",
      "label": "SpringApplication.run",
      "sub": "start",
      "icon": "🚀",
      "w": 190,
      "x": 120,
      "y": 80
    },
    {
      "id": "scan",
      "label": "Component scan",
      "sub": "com.acme.**",
      "icon": "🔍",
      "w": 170,
      "x": 120,
      "y": 260
    },
    {
      "id": "ctx",
      "label": "ApplicationContext",
      "sub": "bean registry",
      "icon": "🫙",
      "w": 190,
      "x": 400,
      "y": 260
    },
    {
      "id": "repo",
      "label": "OrderRepository",
      "sub": "@Repository",
      "icon": "🗃️",
      "w": 170,
      "x": 700,
      "y": 70
    },
    {
      "id": "gw",
      "label": "RazorpayGateway",
      "sub": "@Component",
      "icon": "💳",
      "w": 170,
      "x": 700,
      "y": 200
    },
    {
      "id": "svc",
      "label": "OrderService",
      "sub": "@Service",
      "icon": "⚙️",
      "w": 170,
      "x": 700,
      "y": 330
    },
    {
      "id": "ctrl",
      "label": "OrderController",
      "sub": "@RestController",
      "icon": "🌐",
      "w": 170,
      "x": 700,
      "y": 455
    },
    {
      "id": "test",
      "label": "Unit test",
      "sub": "new OrderService(fake)",
      "icon": "🧪",
      "w": 190,
      "x": 400,
      "y": 455
    }
  ],
  "scenarios": [
    {
      "name": "Startup wiring",
      "steps": [
        {
          "from": "main",
          "to": "scan",
          "label": "scan main package",
          "note": "@SpringBootApplication enables component scanning from its package downwards."
        },
        {
          "from": "scan",
          "to": "ctx",
          "label": "4 bean definitions",
          "note": "Annotated classes become bean definitions (not objects yet).",
          "vars": {
            "Definitions": "4"
          }
        },
        {
          "at": "ctx",
          "label": "build dependency graph",
          "note": "Controller → Service → (Repository, Gateway)."
        },
        {
          "from": "ctx",
          "to": [
            "repo",
            "gw"
          ],
          "label": "create leaves",
          "kind": "ok",
          "note": "Beans with no dependencies are instantiated.",
          "vars": {
            "Created": "OrderRepository, RazorpayGateway"
          }
        },
        {
          "from": "ctx",
          "to": "svc",
          "label": "new OrderService(repo, gw)",
          "kind": "ok",
          "note": "Constructor injection: Spring passes the existing beans by type.",
          "code": "OrderService(OrderRepository repo, PaymentGateway gw)",
          "vars": {
            "Created": "OrderService"
          }
        },
        {
          "from": "ctx",
          "to": "ctrl",
          "label": "new OrderController(svc)",
          "kind": "ok",
          "note": "All beans are singletons by default and shared.",
          "vars": {
            "Created": "OrderController"
          }
        }
      ]
    },
    {
      "name": "Testing without Spring",
      "steps": [
        {
          "at": "test",
          "label": "FakeGateway()",
          "note": "Because dependencies come in through the constructor, a test can pass its own fake.",
          "vars": {
            "Gateway": "fake (no real ₹ charged)"
          }
        },
        {
          "from": "test",
          "to": "svc",
          "label": "new OrderService(mockRepo, fake)",
          "kind": "ok",
          "note": "No container, no network: a fast, isolated unit test.",
          "vars": {
            "Test_time": "8 ms"
          }
        },
        {
          "from": "svc",
          "to": "gw",
          "label": "would call real gateway",
          "kind": "warn",
          "note": "With new RazorpayGateway() hard-coded inside, this test would hit the real payment API.",
          "vars": {
            "Without_DI": "real ₹598 charge in a test"
          }
        }
      ]
    }
  ]
};
