FLOWS["microservices/communication"] = {
  "title": "Placing an order: a chain of calls vs events",
  "nodes": [
    {
      "id": "client",
      "label": "Ravi's app",
      "sub": "Place order",
      "icon": "📱",
      "x": 110,
      "y": 260
    },
    {
      "id": "order",
      "label": "order-service",
      "sub": "orders",
      "icon": "🧾",
      "x": 360,
      "y": 260
    },
    {
      "id": "inv",
      "label": "restaurant-service",
      "sub": "accept?",
      "icon": "🍛",
      "x": 640,
      "y": 80
    },
    {
      "id": "pay",
      "label": "payment-service",
      "sub": "UPI",
      "icon": "💳",
      "x": 640,
      "y": 220
    },
    {
      "id": "email",
      "label": "email-service",
      "sub": "receipt",
      "icon": "✉️",
      "x": 640,
      "y": 360
    },
    {
      "id": "broker",
      "label": "Kafka",
      "sub": "OrderPlaced",
      "icon": "📨",
      "x": 360,
      "y": 450
    }
  ],
  "scenarios": [
    {
      "name": "Everything synchronous",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "POST /orders",
          "note": "order-service calls every other service one after another and waits for each.",
          "vars": {
            "Wait": "0 ms",
            "Result": "waiting"
          }
        },
        {
          "from": "order",
          "to": "inv",
          "label": "accept order (40 ms)",
          "note": "The restaurant accepts.",
          "vars": {
            "Wait": "40 ms"
          }
        },
        {
          "from": "order",
          "to": "pay",
          "label": "charge ₹598 (300 ms)",
          "note": "Payment succeeds.",
          "vars": {
            "Wait": "340 ms"
          }
        },
        {
          "from": "order",
          "to": "email",
          "label": "send receipt...",
          "note": "The email provider is down today. The call hangs until its 5 second timeout.",
          "kind": "warn",
          "vars": {
            "Wait": "5340 ms"
          }
        },
        {
          "from": "order",
          "to": "client",
          "label": "500 error after 5.3 s",
          "note": "Ravi paid, but sees an error, because a receipt email failed. He orders again and gets charged twice.",
          "kind": "err",
          "vars": {
            "Result": "FAILED (but money taken)"
          }
        }
      ]
    },
    {
      "name": "Events for side effects",
      "steps": [
        {
          "from": "client",
          "to": "order",
          "label": "POST /orders",
          "note": "Now only the steps Ravi must wait for stay synchronous.",
          "vars": {
            "Wait": "0 ms",
            "Result": "waiting"
          }
        },
        {
          "from": "order",
          "to": "pay",
          "label": "charge ₹598",
          "note": "Ravi needs to know the payment worked, so this call stays.",
          "vars": {
            "Wait": "300 ms"
          }
        },
        {
          "from": "order",
          "to": "broker",
          "label": "publish OrderPlaced",
          "note": "Everything else reacts to one event."
        },
        {
          "from": "order",
          "to": "client",
          "label": "201 confirmed in 350 ms",
          "note": "Ravi sees the confirmation quickly, even though email is down.",
          "kind": "ok",
          "vars": {
            "Wait": "350 ms",
            "Result": "CONFIRMED"
          }
        },
        {
          "from": "broker",
          "to": "email",
          "label": "receipt sent when email is back",
          "note": "The event waits in Kafka. When the email service recovers 10 minutes later, the receipt goes out. Nothing is lost."
        },
        {
          "from": "broker",
          "to": "inv",
          "label": "restaurant gets the order",
          "note": "Other services subscribe to the same event without order-service knowing about them.",
          "kind": "ok"
        }
      ]
    }
  ]
};
