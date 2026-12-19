FLOWS["rabbitmq/spring-amqp"] = {
  "title": "order-service publishes with RabbitTemplate, email-service listens",
  "nodes": [
    {
      "id": "api",
      "label": "OrderController",
      "sub": "Spring Boot",
      "icon": "🌐",
      "x": 110,
      "y": 260,
      "w": 160
    },
    {
      "id": "tpl",
      "label": "RabbitTemplate",
      "sub": "JSON converter",
      "icon": "📤",
      "x": 350,
      "y": 260,
      "w": 160
    },
    {
      "id": "ex",
      "label": "orders.exchange",
      "sub": "topic",
      "icon": "🔀",
      "x": 590,
      "y": 260,
      "w": 160
    },
    {
      "id": "q",
      "label": "order.email",
      "sub": "queue",
      "icon": "📬",
      "x": 590,
      "y": 440
    },
    {
      "id": "lst",
      "label": "@RabbitListener",
      "sub": "EmailListener",
      "icon": "📧",
      "x": 850,
      "y": 440,
      "w": 160
    },
    {
      "id": "confirm",
      "label": "Publisher confirms",
      "sub": "broker ack",
      "icon": "✅",
      "x": 350,
      "y": 90,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Send and receive",
      "steps": [
        {
          "from": "api",
          "to": "tpl",
          "label": "convertAndSend(OrderPlaced #48213)",
          "note": "The controller hands a Java object to RabbitTemplate.",
          "vars": {
            "Confirmed": "no",
            "Email": "pending"
          },
          "code": "rabbit.convertAndSend(\"orders.exchange\", \"order.placed\", new OrderPlaced(id, total));"
        },
        {
          "from": "tpl",
          "to": "ex",
          "label": "JSON + routing key order.placed",
          "note": "Jackson converts it to JSON."
        },
        {
          "from": "ex",
          "to": "tpl",
          "label": "publisher confirm",
          "note": "The broker confirms it stored the message. Now it is safe to tell Ravi \"order placed\".",
          "vars": {
            "Confirmed": "yes"
          }
        },
        {
          "from": "ex",
          "to": "q",
          "label": "binding order.*",
          "note": "The binding routes it to the email queue."
        },
        {
          "from": "q",
          "to": "lst",
          "label": "onOrderPlaced(evt)",
          "note": "The @RabbitListener method gets a typed OrderPlaced. Returning normally acks it.",
          "kind": "ok",
          "vars": {
            "Email": "sent"
          },
          "code": "@RabbitListener(queues = \"orders.email\")\nvoid onOrderPlaced(OrderPlaced e) { mail.sendConfirmation(e); }"
        }
      ]
    }
  ]
};
