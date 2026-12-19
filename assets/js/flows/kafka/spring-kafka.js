FLOWS["kafka/spring-kafka"] = {
  "title": "Order 48213 through Spring Kafka, then a poison message",
  "nodes": [
    {
      "id": "svc",
      "label": "Order service",
      "sub": "KafkaTemplate",
      "icon": "🧾",
      "x": 110,
      "y": 260
    },
    {
      "id": "topic",
      "label": "orders topic",
      "sub": "3 partitions",
      "icon": "📨",
      "x": 360,
      "y": 260
    },
    {
      "id": "lis",
      "label": "@KafkaListener",
      "sub": "notifier group",
      "icon": "👂",
      "x": 610,
      "y": 260
    },
    {
      "id": "eh",
      "label": "Error handler",
      "sub": "3 retries, backoff",
      "icon": "🔁",
      "x": 610,
      "y": 440
    },
    {
      "id": "dlt",
      "label": "orders.DLT",
      "sub": "parked",
      "icon": "🧯",
      "x": 860,
      "y": 440
    },
    {
      "id": "out",
      "label": "Push sent",
      "sub": "to Ravi",
      "icon": "📱",
      "x": 860,
      "y": 120
    }
  ],
  "scenarios": [
    {
      "name": "Happy path",
      "steps": [
        {
          "from": "svc",
          "to": "topic",
          "label": "send(key 48213)",
          "note": "Key keeps all events of this order on one partition.",
          "vars": {
            "Order": "48213",
            "Partition": "1"
          }
        },
        {
          "from": "topic",
          "to": "lis",
          "label": "poll",
          "note": "Consumer thread 2 of 3 gets it.",
          "vars": {
            "Offset": "1027"
          }
        },
        {
          "from": "lis",
          "to": "out",
          "label": "orderConfirmed()",
          "note": "Method returns, so the offset is committed.",
          "kind": "ok",
          "vars": {
            "Committed": "1027"
          }
        }
      ]
    },
    {
      "name": "Poison message",
      "steps": [
        {
          "from": "topic",
          "to": "lis",
          "label": "bad payload",
          "note": "Total is negative because of a bug upstream.",
          "kind": "warn",
          "vars": {
            "Offset": "1028"
          }
        },
        {
          "from": "lis",
          "to": "eh",
          "label": "exception",
          "note": "Retried after 1 s, 2 s, 4 s.",
          "vars": {
            "Attempts": "4"
          }
        },
        {
          "from": "eh",
          "to": "dlt",
          "label": "give up",
          "note": "Published to orders.DLT with the error in headers; partition moves on.",
          "kind": "fail",
          "vars": {
            "DLT_records": "1",
            "Next_offset": "1029"
          },
          "code": "@KafkaListener(topics = \"orders\", groupId = \"notifier\", concurrency = \"3\")\nvoid on(OrderPlaced e) {\n    notifier.orderConfirmed(e.orderId());\n}",
          "lang": "java"
        }
      ]
    }
  ]
};
