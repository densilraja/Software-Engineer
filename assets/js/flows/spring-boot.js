FLOWS["spring-boot"] = {
  "title": "Ravi orders 2 Chicken Biryani: one HTTP request through Spring Boot",
  "nodes": [
    {
      "id": "client",
      "label": "Client",
      "sub": "curl / React app",
      "icon": "💻",
      "x": 90,
      "y": 270,
      "w": 140
    },
    {
      "id": "tomcat",
      "label": "Tomcat",
      "sub": "thread pool",
      "icon": "🐱",
      "x": 300,
      "y": 110,
      "w": 150
    },
    {
      "id": "filter",
      "label": "Filter chain",
      "sub": "Spring Security",
      "icon": "🛡️",
      "x": 300,
      "y": 270
    },
    {
      "id": "dispatcher",
      "label": "DispatcherServlet",
      "sub": "front controller",
      "icon": "🚦",
      "w": 170,
      "x": 300,
      "y": 420
    },
    {
      "id": "controller",
      "label": "@RestController",
      "sub": "OrderController",
      "icon": "🎮",
      "w": 165,
      "x": 530,
      "y": 420
    },
    {
      "id": "service",
      "label": "@Service",
      "sub": "@Transactional",
      "icon": "🧩",
      "x": 530,
      "y": 270
    },
    {
      "id": "repo",
      "label": "JpaRepository",
      "sub": "Hibernate",
      "icon": "🗃️",
      "x": 530,
      "y": 110
    },
    {
      "id": "advice",
      "label": "@ControllerAdvice",
      "sub": "error handler",
      "icon": "🚑",
      "w": 165,
      "x": 710,
      "y": 270
    },
    {
      "id": "db",
      "label": "PostgreSQL",
      "sub": "orders table",
      "icon": "🐘",
      "kind": "db",
      "x": 900,
      "y": 110
    },
    {
      "id": "ctx",
      "label": "ApplicationContext",
      "sub": "IoC container",
      "icon": "🫙",
      "w": 175,
      "x": 890,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "at": "ctx",
          "label": "SpringApplication.run()",
          "note": "Main() calls SpringApplication.run, which creates the ApplicationContext (the IoC container).",
          "vars": {
            "App": "order-service starting"
          }
        },
        {
          "at": "ctx",
          "label": "@ComponentScan",
          "note": "It scans packages under the @SpringBootApplication class for @Component, @Service, @Repository and @Controller and registers bean definitions.",
          "vars": {
            "Found": "OrderController, OrderService, OrderRepository"
          }
        },
        {
          "at": "ctx",
          "label": "auto-configuration",
          "note": "Spring-boot-autoconfigure reads AutoConfiguration.imports and applies @ConditionalOnClass / @ConditionalOnMissingBean configs: DataSource, Jackson, Tomcat…",
          "vars": {
            "Auto_config": "Tomcat, Jackson, Hikari, JPA"
          }
        },
        {
          "from": "ctx",
          "to": [
            "repo",
            "service",
            "controller"
          ],
          "label": "create + inject beans",
          "note": "Beans are instantiated as singletons and dependencies injected through constructors.",
          "vars": {
            "Beans": "ready (singletons)"
          }
        },
        {
          "from": "ctx",
          "to": "tomcat",
          "label": "start :8080",
          "note": "The embedded Tomcat starts and the app is ready.",
          "vars": {
            "Listening": ":8080"
          }
        }
      ]
    },
    {
      "name": "POST /orders",
      "steps": [
        {
          "from": "client",
          "to": "tomcat",
          "label": "POST /orders",
          "note": "Ravi taps Place Order. The app sends POST /orders with 2 Chicken Biryani, ₹598. Tomcat picks a worker thread for it.",
          "vars": {
            "Request": "POST /orders (2 Chicken Biryani)"
          }
        },
        {
          "from": "tomcat",
          "to": "filter",
          "label": "Bearer JWT",
          "note": "Servlet filters run first.",
          "vars": {
            "User": "Ravi (JWT ok)"
          }
        },
        {
          "from": "filter",
          "to": "dispatcher",
          "label": "authenticated",
          "kind": "ok",
          "note": "The request reaches the DispatcherServlet, Spring MVC's front controller."
        },
        {
          "at": "dispatcher",
          "label": "HandlerMapping",
          "note": "It finds the controller method mapped to POST /orders and runs interceptors.",
          "vars": {
            "Handler": "OrderController.placeOrder"
          }
        },
        {
          "from": "dispatcher",
          "to": "controller",
          "label": "@RequestBody OrderDto",
          "note": "HttpMessageConverters (Jackson) deserialize JSON into the DTO and @Valid runs bean validation.",
          "vars": {
            "Dto": "2 x Chicken Biryani, ₹598"
          }
        },
        {
          "from": "controller",
          "to": "service",
          "label": "placeOrder(dto)",
          "note": "The controller delegates."
        },
        {
          "from": "service",
          "to": "repo",
          "label": "save(order)",
          "note": "Business rules run, then the repository is called.",
          "vars": {
            "Rule": "restaurant open, total ₹598"
          }
        },
        {
          "from": "repo",
          "to": "db",
          "label": "INSERT …",
          "note": "Hibernate flushes the entity as SQL using a pooled connection from HikariCP."
        },
        {
          "from": "db",
          "to": "repo",
          "label": "id = 48213",
          "kind": "ok",
          "note": "The database returns the generated id.",
          "vars": {
            "Order_id": "48213"
          }
        },
        {
          "from": "service",
          "to": "controller",
          "label": "Order",
          "kind": "ok",
          "note": "The domain object goes back to the controller, which maps it to a response DTO."
        },
        {
          "from": "controller",
          "to": "client",
          "label": "201 Created",
          "kind": "ok",
          "note": "Jackson serializes the response, the status and Location header are set, and the worker thread returns to the pool.",
          "vars": {
            "Response": "201 Created /orders/48213"
          }
        }
      ]
    },
    {
      "name": "Validation error",
      "steps": [
        {
          "from": "client",
          "to": "tomcat",
          "label": "POST /orders {qty:-1}",
          "note": "A bad payload arrives.",
          "vars": {
            "Request": "qty -1 (app bug)"
          }
        },
        {
          "from": "tomcat",
          "to": "dispatcher",
          "label": "authenticated",
          "note": "Security passes, MVC dispatches as before."
        },
        {
          "from": "dispatcher",
          "to": "controller",
          "label": "@Valid fails",
          "kind": "err",
          "note": "Bean validation (@Min(1)) fails before the controller body runs and MethodArgumentNotValidException is thrown.",
          "vars": {
            "Validation": "qty must be at least 1"
          }
        },
        {
          "from": "controller",
          "to": "advice",
          "label": "exception",
          "kind": "err",
          "note": "A global @RestControllerAdvice with @ExceptionHandler catches it."
        },
        {
          "from": "advice",
          "to": "client",
          "label": "400 ProblemDetail",
          "kind": "err",
          "note": "A consistent RFC 7807 error body is returned with field errors, and nothing touched the database.",
          "vars": {
            "Response": "400 ProblemDetail"
          }
        }
      ]
    }
  ]
};
