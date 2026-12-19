FLOWS["rabbitmq/architecture-exchanges"] = {
  "title": "Routing OTPs, audit logs and Indian orders with different exchanges",
  "nodes": [
    {
      "id": "prod",
      "label": "food app",
      "sub": "publisher",
      "icon": "📤",
      "x": 100,
      "y": 260,
      "w": 130
    },
    {
      "id": "direct",
      "label": "direct exchange",
      "sub": "exact key",
      "icon": "🎯",
      "x": 350,
      "y": 90,
      "w": 160
    },
    {
      "id": "fanout",
      "label": "fanout exchange",
      "sub": "ignores key",
      "icon": "📢",
      "x": 350,
      "y": 260,
      "w": 160
    },
    {
      "id": "topic",
      "label": "topic exchange",
      "sub": "wildcards",
      "icon": "🔀",
      "x": 350,
      "y": 430,
      "w": 160
    },
    {
      "id": "qa",
      "label": "sms queue",
      "sub": "key: otp",
      "icon": "📬",
      "x": 650,
      "y": 90
    },
    {
      "id": "qb",
      "label": "audit queue",
      "sub": "bound to fanout",
      "icon": "📬",
      "x": 650,
      "y": 260
    },
    {
      "id": "qc",
      "label": "india-orders",
      "sub": "order.in.*",
      "icon": "📬",
      "x": 650,
      "y": 430
    },
    {
      "id": "cons",
      "label": "Consumers",
      "sub": "one per queue",
      "icon": "👥",
      "x": 890,
      "y": 260,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Routing styles",
      "steps": [
        {
          "from": "prod",
          "to": "direct",
          "label": "key=otp",
          "note": "Ravi asks for a login OTP. A direct exchange sends it only to queues bound with exactly \"otp\".",
          "vars": {
            "Message": "OTP 482913"
          }
        },
        {
          "from": "direct",
          "to": "qa",
          "label": "otp = otp",
          "note": "Only the SMS queue matches. The SMS goes out in seconds."
        },
        {
          "from": "prod",
          "to": "fanout",
          "label": "any key",
          "note": "Every action is also sent to a fanout exchange.",
          "vars": {
            "Message": "audit event"
          }
        },
        {
          "from": "fanout",
          "to": "qb",
          "label": "copy",
          "note": "The audit queue gets a copy of everything for compliance."
        },
        {
          "from": "prod",
          "to": "topic",
          "label": "order.in.paid",
          "note": "Ravi's order is published with key order.in.paid (country = in).",
          "vars": {
            "Message": "order #48213"
          }
        },
        {
          "from": "topic",
          "to": "qc",
          "label": "order.in.*",
          "note": "This binding takes only Indian orders, for the India tax service."
        },
        {
          "from": "qc",
          "to": "cons",
          "label": "consume",
          "note": "Consumers always read from queues, never from exchanges.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "No matching binding",
      "steps": [
        {
          "from": "prod",
          "to": "direct",
          "label": "key=email",
          "note": "A new feature publishes with key \"email\", but nobody bound a queue for it.",
          "vars": {
            "Message": "welcome email"
          }
        },
        {
          "at": "direct",
          "label": "dropped",
          "note": "The message silently disappears. Use the mandatory flag or an alternate exchange to catch this.",
          "kind": "err"
        }
      ]
    }
  ]
};
