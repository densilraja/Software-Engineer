FLOWS["spring-boot/commands"] = {
  "title": "Initializr → run → package → container → inspect with Actuator",
  "nodes": [
    {
      "id": "init",
      "label": "start.spring.io",
      "sub": "curl … -o orders.zip",
      "icon": "🌱",
      "w": 180,
      "x": 120,
      "y": 100
    },
    {
      "id": "run",
      "label": "./mvnw spring-boot:run",
      "sub": "-Dspring-boot.run.profiles=dev",
      "icon": "▶️",
      "w": 220,
      "x": 420,
      "y": 100
    },
    {
      "id": "jar",
      "label": "app.jar",
      "sub": "./mvnw package",
      "icon": "📦",
      "x": 420,
      "y": 260
    },
    {
      "id": "img",
      "label": "OCI image",
      "sub": "spring-boot:build-image",
      "icon": "🐳",
      "w": 190,
      "x": 420,
      "y": 420
    },
    {
      "id": "app",
      "label": "Running app",
      "sub": "--spring.profiles.active=prod",
      "icon": "🍃",
      "w": 210,
      "x": 800,
      "y": 260
    },
    {
      "id": "act",
      "label": "/actuator",
      "sub": "health, metrics, loggers",
      "icon": "🩺",
      "w": 180,
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "Lifecycle",
      "steps": [
        {
          "from": "init",
          "to": "run",
          "label": "unzip & run",
          "note": "Generate a project with the dependencies you need and start it from source.",
          "vars": {
            "Project": "order-service (web, jpa, actuator)"
          }
        },
        {
          "from": "run",
          "to": "jar",
          "label": "./mvnw clean package",
          "note": "Build the executable jar.",
          "vars": {
            "Built": "target/order-service.jar"
          }
        },
        {
          "from": "jar",
          "to": "app",
          "label": "java -jar app.jar --spring.profiles.active=prod",
          "kind": "ok",
          "note": "Same jar, configured per environment by args/env vars.",
          "vars": {
            "Running": "prod profile"
          }
        },
        {
          "from": "jar",
          "to": "img",
          "label": "./mvnw spring-boot:build-image",
          "note": "Or build a container image with buildpacks.",
          "vars": {
            "Image": "order-service:1.0"
          }
        },
        {
          "from": "img",
          "to": "app",
          "label": "docker run -e SPRING_PROFILES_ACTIVE=prod",
          "kind": "ok",
          "note": "Docker run -e SPRING_PROFILES_ACTIVE=prod"
        },
        {
          "from": "act",
          "to": "app",
          "label": "curl /actuator/health, POST /actuator/loggers",
          "kind": "ok",
          "note": "Inspect and tune the running app (change log level live).",
          "vars": {
            "Health": "UP",
            "log level": "DEBUG for orders"
          }
        }
      ]
    }
  ]
};
