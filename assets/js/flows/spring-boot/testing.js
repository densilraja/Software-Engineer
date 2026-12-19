FLOWS["spring-boot/testing"] = {
  "title": "What each test type starts",
  "nodes": [
    {
      "id": "unit",
      "label": "Unit test",
      "sub": "JUnit + Mockito",
      "icon": "🧪",
      "w": 160,
      "x": 100,
      "y": 80
    },
    {
      "id": "slice",
      "label": "@WebMvcTest",
      "sub": "MockMvc",
      "icon": "🍰",
      "w": 160,
      "x": 100,
      "y": 260
    },
    {
      "id": "it",
      "label": "@SpringBootTest",
      "sub": "RANDOM_PORT",
      "icon": "🏗️",
      "w": 170,
      "x": 100,
      "y": 440
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "real",
      "icon": "🌐",
      "x": 400,
      "y": 260
    },
    {
      "id": "svc",
      "label": "Service",
      "sub": "real or @MockitoBean",
      "icon": "⚙️",
      "w": 170,
      "x": 640,
      "y": 160
    },
    {
      "id": "mock",
      "label": "Mocks",
      "sub": "repo, gateway",
      "icon": "🎭",
      "x": 400,
      "y": 80
    },
    {
      "id": "repo",
      "label": "Repository",
      "sub": "JPA",
      "icon": "🗂️",
      "x": 640,
      "y": 380
    },
    {
      "id": "pg",
      "label": "Postgres container",
      "sub": "Testcontainers",
      "icon": "🐳",
      "w": 180,
      "x": 880,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "Unit",
      "steps": [
        {
          "from": "unit",
          "to": "mock",
          "label": "mock(repo), mock(gw)",
          "note": "No Spring at all."
        },
        {
          "from": "unit",
          "to": "svc",
          "label": "new OrderService(repo, gw).place()",
          "kind": "ok",
          "note": "Runs in milliseconds; verifies business logic only.",
          "vars": {
            "Ran": "placeOrder in 5 ms"
          }
        }
      ]
    },
    {
      "name": "Web slice",
      "steps": [
        {
          "from": "slice",
          "to": "ctrl",
          "label": "MockMvc POST /api/orders",
          "note": "Only the MVC layer starts: controller, advice, Jackson, validation.",
          "vars": {
            "Request": "POST qty 0"
          }
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "@MockitoBean service",
          "kind": "warn",
          "note": "The service is replaced by a mock bean."
        },
        {
          "from": "ctrl",
          "to": "slice",
          "label": "400 + JSON errors asserted",
          "kind": "ok",
          "note": "Checks mapping, validation and error format.",
          "vars": {
            "Asserted": "400 + field error"
          }
        }
      ]
    },
    {
      "name": "Integration",
      "steps": [
        {
          "from": "it",
          "to": "pg",
          "label": "start postgres:16",
          "note": "Testcontainers launches a real database in Docker; @ServiceConnection injects its URL.",
          "vars": {
            "Database": "real MySQL in Docker"
          }
        },
        {
          "from": "it",
          "to": "ctrl",
          "label": "HTTP POST on random port",
          "note": "The full application context runs, like production.",
          "vars": {
            "Request": "real HTTP order"
          }
        },
        {
          "from": "ctrl",
          "to": "svc",
          "label": "real service",
          "note": "Nothing is mocked."
        },
        {
          "from": "svc",
          "to": "repo",
          "label": "save()",
          "note": "Flyway migrations already ran on startup."
        },
        {
          "from": "repo",
          "to": "pg",
          "label": "INSERT",
          "kind": "ok",
          "note": "Verifies SQL, constraints and wiring end to end.",
          "vars": {
            "Saved": "order row with ₹598"
          }
        }
      ]
    }
  ]
};
