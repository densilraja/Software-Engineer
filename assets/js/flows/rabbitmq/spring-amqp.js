FLOWS["rabbitmq/spring-amqp"] = {
  "title": "RabbitTemplate publishes, @RabbitListener consumes",
  "nodes": [
    {
      "id": "api",
      "label": "OrderController",
      "sub": "POST /orders",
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
      "label": "orders.email",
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
          "label": "convertAndSend()",
          "note": "The controller hands an OrderPlaced object to RabbitTemplate.",
          "code": "rabbit.convertAndSend(\"orders.exchange\", \"order.placed\", new OrderPlaced(id, total));"
        },
        {
          "from": "tpl",
          "to": "ex",
          "label": "JSON + routing key",
          "note": "Jackson2JsonMessageConverter turns it into JSON with a content-type header."
        },
        {
          "from": "ex",
          "to": "tpl",
          "label": "confirm ack",
          "kind": "ok",
          "note": "With publisher confirms, the broker tells you the message is safely stored."
        },
        {
          "from": "ex",
          "to": "q",
          "label": "binding order.*",
          "note": "The binding declared as a Spring bean routes it to the queue."
        },
        {
          "from": "q",
          "to": "lst",
          "label": "onOrderPlaced(evt)",
          "kind": "ok",
          "note": "The listener method gets a typed object. Returning normally acks it; throwing triggers retry or DLQ.",
          "code": "@RabbitListener(queues = \"orders.email\")\nvoid onOrderPlaced(OrderPlaced e) { mail.sendConfirmation(e); }"
        }
      ]
    }
  ]
};
