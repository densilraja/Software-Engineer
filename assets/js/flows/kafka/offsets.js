FLOWS["kafka/offsets"] = {
  "title": "Bookmarking where the SMS service is in the order stream",
  "nodes": [
    {
      "id": "part",
      "label": "order-events P0",
      "sub": "log",
      "icon": "📜",
      "x": 120,
      "y": 250
    },
    {
      "id": "cons",
      "label": "sms-service",
      "sub": "consumer",
      "icon": "📥",
      "x": 420,
      "y": 250
    },
    {
      "id": "work",
      "label": "Send SMS",
      "sub": "\"order confirmed\"",
      "icon": "💳",
      "x": 420,
      "y": 430
    },
    {
      "id": "off",
      "label": "__consumer_offsets",
      "sub": "billing/orders-0 = 4",
      "icon": "🔖",
      "w": 200,
      "x": 780,
      "y": 120
    },
    {
      "id": "admin",
      "label": "Ops",
      "sub": "reset-offsets",
      "icon": "🛠️",
      "x": 780,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "off",
          "to": "cons",
          "label": "start at committed offset 4",
          "note": "The bookmark says: next record to read is 4.",
          "vars": {
            "Next_offset": "4",
            "SMS_sent": "0"
          }
        },
        {
          "from": "part",
          "to": "cons",
          "label": "poll records 4..7",
          "note": "Four new orders, including Ravi's."
        },
        {
          "from": "cons",
          "to": "work",
          "label": "send 4 SMS",
          "note": "Each customer gets \"Your order is confirmed\".",
          "vars": {
            "SMS_sent": "4"
          }
        },
        {
          "from": "cons",
          "to": "off",
          "label": "commitSync 8",
          "note": "Only after sending does it move the bookmark.",
          "kind": "ok",
          "vars": {
            "Next_offset": "8"
          }
        }
      ]
    },
    {
      "name": "Replay after a bug",
      "steps": [
        {
          "from": "admin",
          "to": "off",
          "label": "reset to yesterday 6 PM",
          "note": "Yesterday's SMS had a wrong ETA. With sms-service stopped, ops move the bookmark back.",
          "vars": {
            "Next_offset": "0"
          }
        },
        {
          "from": "off",
          "to": "cons",
          "label": "start at 0",
          "note": "sms-service restarts from there."
        },
        {
          "from": "part",
          "to": "cons",
          "label": "re-read history",
          "note": "Kafka never deleted the events, so the corrected messages can be resent.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Crash before commit",
      "steps": [
        {
          "from": "part",
          "to": "cons",
          "label": "poll 8..9",
          "note": "Two more orders.",
          "vars": {
            "Next_offset": "8"
          }
        },
        {
          "from": "cons",
          "to": "work",
          "label": "send 2 SMS",
          "note": "Both customers get their SMS.",
          "vars": {
            "SMS_sent": "6"
          }
        },
        {
          "at": "cons",
          "label": "crash before commit",
          "note": "The pod dies before saving the bookmark.",
          "kind": "err"
        },
        {
          "from": "off",
          "to": "cons",
          "label": "restart at 8 again",
          "note": "Both customers get the SMS twice. That is at least once delivery. Dedupe by order id to avoid it.",
          "kind": "warn"
        }
      ]
    }
  ]
};
