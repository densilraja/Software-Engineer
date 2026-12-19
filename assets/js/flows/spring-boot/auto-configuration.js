FLOWS["spring-boot/auto-configuration"] = {
  "title": "Conditions decide which auto-configurations apply",
  "nodes": [
    {
      "id": "app",
      "label": "@SpringBootApplication",
      "sub": "EnableAutoConfiguration",
      "icon": "🚀",
      "w": 200,
      "x": 130,
      "y": 80
    },
    {
      "id": "imports",
      "label": "AutoConfiguration.imports",
      "sub": "~150 candidates",
      "icon": "📋",
      "w": 210,
      "x": 130,
      "y": 260
    },
    {
      "id": "cp",
      "label": "Classpath",
      "sub": "web, data-jpa, h2",
      "icon": "📚",
      "w": 170,
      "x": 130,
      "y": 440
    },
    {
      "id": "cond",
      "label": "Condition evaluator",
      "sub": "OnClass · OnMissingBean",
      "icon": "⚖️",
      "w": 210,
      "x": 450,
      "y": 260
    },
    {
      "id": "web",
      "label": "WebMvc + Tomcat",
      "sub": "applied",
      "icon": "🌐",
      "w": 170,
      "x": 800,
      "y": 70
    },
    {
      "id": "ds",
      "label": "DataSource (Hikari)",
      "sub": "applied",
      "icon": "🗄️",
      "w": 180,
      "x": 800,
      "y": 200
    },
    {
      "id": "kafka",
      "label": "KafkaAutoConfig",
      "sub": "skipped",
      "icon": "⏭️",
      "w": 170,
      "x": 800,
      "y": 330
    },
    {
      "id": "mine",
      "label": "Your DataSource @Bean",
      "sub": "custom pool",
      "icon": "🧑‍💻",
      "w": 190,
      "x": 800,
      "y": 455
    }
  ],
  "scenarios": [
    {
      "name": "Startup",
      "steps": [
        {
          "from": "app",
          "to": "imports",
          "label": "load candidates",
          "note": "Boot reads the list of auto-configuration classes from all jars.",
          "vars": {
            "Candidates": "150+ auto-configs"
          }
        },
        {
          "from": "imports",
          "to": "cond",
          "label": "evaluate each",
          "note": "Every candidate is guarded by @Conditional annotations."
        },
        {
          "from": "cp",
          "to": "cond",
          "label": "DispatcherServlet present",
          "note": "Starter-web put Spring MVC and Tomcat on the classpath.",
          "vars": {
            "On_classpath": "spring-web, JPA, MySQL driver"
          }
        },
        {
          "from": "cond",
          "to": "web",
          "label": "OnWebApplication ✓",
          "kind": "ok",
          "note": "Embedded Tomcat, DispatcherServlet and Jackson are configured.",
          "vars": {
            "Web": "configured (Tomcat :8080)"
          }
        },
        {
          "from": "cond",
          "to": "ds",
          "label": "OnClass(DataSource) ✓, OnMissingBean ✓",
          "kind": "ok",
          "note": "A HikariCP pool is built from spring.datasource.* properties.",
          "vars": {
            "DataSource": "Hikari pool of 10"
          }
        },
        {
          "from": "cond",
          "to": "kafka",
          "label": "OnClass(KafkaTemplate) ✗",
          "kind": "warn",
          "note": "Kafka isn't on the classpath, so nothing Kafka-related is created.",
          "vars": {
            "Kafka": "skipped (not on classpath)"
          }
        }
      ]
    },
    {
      "name": "You override",
      "steps": [
        {
          "at": "mine",
          "label": "@Bean DataSource",
          "note": "You define your own DataSource for a special pool setup.",
          "vars": {
            "Your_bean": "DataSource with 30 connections"
          }
        },
        {
          "from": "mine",
          "to": "cond",
          "label": "bean already exists",
          "note": "The condition sees a user bean of the same type."
        },
        {
          "from": "cond",
          "to": "ds",
          "label": "OnMissingBean ✗ → back off",
          "kind": "warn",
          "note": "Boot's default is skipped; your bean wins.",
          "vars": {
            "Used": "your DataSource"
          }
        },
        {
          "at": "cond",
          "label": "--debug report",
          "kind": "ok",
          "note": "The condition evaluation report lists positive and negative matches with reasons."
        }
      ]
    }
  ]
};
