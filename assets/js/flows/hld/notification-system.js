FLOWS["hld/notification-system"] = {
  "title": "Ravi's \"out for delivery\" notification",
  "nodes": [
    {
      "id": "ord",
      "label": "Order service",
      "sub": "publishes event",
      "icon": "🧾",
      "x": 110,
      "y": 120
    },
    {
      "id": "kafka",
      "label": "Kafka",
      "sub": "notifications topic",
      "icon": "📨",
      "x": 330,
      "y": 120
    },
    {
      "id": "notif",
      "label": "Notification svc",
      "sub": "prefs, limits, template",
      "icon": "🔔",
      "x": 560,
      "y": 120
    },
    {
      "id": "redis",
      "label": "Redis",
      "sub": "prefs + tokens",
      "icon": "⚡",
      "x": 560,
      "y": 400
    },
    {
      "id": "push",
      "label": "Push worker",
      "sub": "FCM / APNs",
      "icon": "📱",
      "x": 820,
      "y": 70
    },
    {
      "id": "sms",
      "label": "SMS worker",
      "sub": "gateway",
      "icon": "💬",
      "x": 820,
      "y": 200
    },
    {
      "id": "log",
      "label": "notification_log",
      "sub": "status per send",
      "icon": "🗄️",
      "x": 820,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Send",
      "steps": [
        {
          "from": "ord",
          "to": "kafka",
          "label": "OrderOutForDelivery",
          "note": "The order service only publishes an event.",
          "vars": {
            "Order": "#48213",
            "Event": "out for delivery"
          }
        },
        {
          "from": "kafka",
          "to": "notif",
          "label": "consume",
          "note": "The notification service picks it up."
        },
        {
          "from": "notif",
          "to": "redis",
          "label": "prefs + device",
          "note": "Push and SMS enabled, not in quiet hours.",
          "vars": {
            "Channels": "push, SMS"
          }
        },
        {
          "from": "notif",
          "to": "log",
          "label": "insert key",
          "note": "Idempotency key eventId:push stored as QUEUED.",
          "vars": {
            "Status": "QUEUED"
          }
        },
        {
          "from": "notif",
          "to": "push",
          "label": "high priority",
          "note": "\"Your order #48213 is on the way\".",
          "vars": {
            "Push": "sent 8:41 PM"
          }
        },
        {
          "from": "push",
          "to": "log",
          "label": "token expired",
          "note": "FCM says the token is no longer valid.",
          "kind": "warn",
          "vars": {
            "Push": "FAILED"
          }
        },
        {
          "from": "notif",
          "to": "sms",
          "label": "fallback",
          "note": "SMS goes out instead.",
          "kind": "ok",
          "vars": {
            "SMS": "delivered 8:41 PM"
          },
          "code": "String key = e.eventId() + \":\" + ch;\nif (!log.insertIfAbsent(key, e.userId(), ch)) return;  // duplicate event\nqueues.publish(ch.queueFor(e.priority()), new Delivery(key, ch, body));",
          "lang": "java"
        }
      ]
    }
  ]
};
