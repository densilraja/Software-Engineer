FLOWS["spring-boot/async-scheduling"] = {
  "title": "Ravi pays, then the expiry job runs",
  "nodes": [
    {
      "id": "api",
      "label": "Checkout API",
      "sub": "HTTP thread",
      "icon": "🌐",
      "x": 120,
      "y": 260
    },
    {
      "id": "mail",
      "label": "ReceiptMailer",
      "sub": "@Async",
      "icon": "📧",
      "x": 380,
      "y": 120
    },
    {
      "id": "pool",
      "label": "mail- pool",
      "sub": "4 to 8 threads",
      "icon": "🧵",
      "x": 640,
      "y": 120
    },
    {
      "id": "smtp",
      "label": "Mail server",
      "sub": "SMTP",
      "icon": "✉️",
      "x": 880,
      "y": 120
    },
    {
      "id": "job",
      "label": "HoldExpiryJob",
      "sub": "@Scheduled",
      "icon": "⏰",
      "x": 380,
      "y": 420
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "orders",
      "icon": "🗄️",
      "x": 640,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Async receipt",
      "steps": [
        {
          "from": "api",
          "to": "mail",
          "label": "send(48213)",
          "note": "The proxy queues the call and returns at once.",
          "vars": {
            "HTTP_response": "12 ms"
          }
        },
        {
          "from": "mail",
          "to": "pool",
          "label": "queued",
          "note": "A mail- thread picks it up.",
          "vars": {
            "Queue": "1 of 500"
          }
        },
        {
          "from": "pool",
          "to": "smtp",
          "label": "send receipt",
          "note": "800 ms, off the request thread.",
          "kind": "ok",
          "vars": {
            "Email": "sent 8:05:01 PM"
          }
        }
      ]
    },
    {
      "name": "Scheduled cleanup",
      "steps": [
        {
          "from": "job",
          "to": "db",
          "label": "every 60 s",
          "note": "Cancel orders unpaid for more than 10 minutes.",
          "vars": {
            "Run": "8:10 PM"
          }
        },
        {
          "from": "db",
          "to": "job",
          "label": "7 cancelled",
          "note": "Stock released for those orders.",
          "kind": "ok",
          "vars": {
            "Cancelled": "7"
          },
          "code": "@Async(\"mailExecutor\")\npublic CompletableFuture<Void> send(long orderId) { ... }\n\n@Scheduled(fixedDelay = 60_000)\nvoid expireUnpaid() { orders.cancelUnpaidOlderThan(Duration.ofMinutes(10)); }",
          "lang": "java"
        }
      ]
    }
  ]
};
