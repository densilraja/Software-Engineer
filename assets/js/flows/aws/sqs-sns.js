FLOWS["aws/sqs-sns"] = {
  "title": "OrderPlaced #48213 fans out to payment, email and analytics",
  "nodes": [
    {
      "id": "order",
      "label": "Order service",
      "sub": "publishes event",
      "icon": "🛒",
      "w": 160,
      "x": 100,
      "y": 240
    },
    {
      "id": "sns",
      "label": "SNS topic",
      "sub": "order-events",
      "icon": "📣",
      "x": 330,
      "y": 240
    },
    {
      "id": "q1",
      "label": "payment-queue",
      "sub": "SQS",
      "icon": "📥",
      "w": 160,
      "x": 580,
      "y": 80
    },
    {
      "id": "q2",
      "label": "email-queue",
      "sub": "SQS",
      "icon": "📥",
      "w": 160,
      "x": 580,
      "y": 240
    },
    {
      "id": "q3",
      "label": "inventory-queue",
      "sub": "SQS",
      "icon": "📥",
      "w": 160,
      "x": 580,
      "y": 400
    },
    {
      "id": "pay",
      "label": "Payment svc",
      "sub": "consumer",
      "icon": "💳",
      "x": 850,
      "y": 80
    },
    {
      "id": "mail",
      "label": "Email svc",
      "sub": "consumer",
      "icon": "✉️",
      "x": 850,
      "y": 240
    },
    {
      "id": "dlq",
      "label": "email-dlq",
      "sub": "after 3 tries",
      "icon": "☠️",
      "x": 850,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Fan-out",
      "steps": [
        {
          "from": "order",
          "to": "sns",
          "label": "Publish OrderPlaced #9002",
          "note": "The order service doesn't know who listens."
        },
        {
          "from": "sns",
          "to": [
            "q1",
            "q2",
            "q3"
          ],
          "label": "copy to each subscription",
          "note": "Each queue gets its own copy of the message.",
          "vars": {
            "Queues_with_copy": "3"
          }
        },
        {
          "from": "pay",
          "to": "q1",
          "label": "ReceiveMessage (long poll)",
          "note": "Consumers pull at their own pace."
        },
        {
          "at": "pay",
          "label": "charge card",
          "kind": "ok",
          "note": "Processing succeeds."
        },
        {
          "from": "pay",
          "to": "q1",
          "label": "DeleteMessage",
          "kind": "ok",
          "note": "Deleting acknowledges the message; otherwise it would reappear.",
          "vars": {
            "payment_queue": "done"
          }
        }
      ]
    },
    {
      "name": "Retry & DLQ",
      "steps": [
        {
          "from": "mail",
          "to": "q2",
          "label": "ReceiveMessage",
          "note": "The message becomes invisible for the visibility timeout (30 s)."
        },
        {
          "at": "mail",
          "label": "SMTP down → crash",
          "kind": "err",
          "note": "No DeleteMessage is sent.",
          "vars": {
            "email_attempt": "1"
          }
        },
        {
          "at": "q2",
          "label": "visible again (receive count 2)",
          "kind": "warn",
          "note": "After the timeout the message is retried."
        },
        {
          "from": "mail",
          "to": "q2",
          "label": "fails again (count 3)",
          "kind": "err",
          "note": "The redrive policy allows maxReceiveCount = 3.",
          "vars": {
            "email_attempt": "3"
          }
        },
        {
          "from": "q2",
          "to": "dlq",
          "label": "move to DLQ",
          "kind": "warn",
          "note": "Poison messages are parked so they don't block others.",
          "vars": {
            "In_DLQ": "yes"
          }
        }
      ]
    }
  ]
};
