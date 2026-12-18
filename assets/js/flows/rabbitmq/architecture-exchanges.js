FLOWS["rabbitmq/architecture-exchanges"] = {
  "title": "Direct, fanout, topic and headers exchanges",
  "nodes": [
    {
      "id": "prod",
      "label": "Producer",
      "sub": "publish(key)",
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
          "note": "A direct exchange sends to queues bound with exactly that key."
        },
        {
          "from": "direct",
          "to": "qa",
          "label": "otp = otp",
          "kind": "ok",
          "note": "Only the sms queue is bound with key otp."
        },
        {
          "from": "prod",
          "to": "fanout",
          "label": "any key",
          "note": "A fanout exchange copies every message to every bound queue. Good for broadcasts."
        },
        {
          "from": "fanout",
          "to": "qb",
          "label": "copy",
          "kind": "ok",
          "note": "The audit queue gets everything."
        },
        {
          "from": "prod",
          "to": "topic",
          "label": "order.in.paid",
          "note": "A topic exchange matches dotted keys with * (one word) and # (zero or more words)."
        },
        {
          "from": "topic",
          "to": "qc",
          "label": "order.in.*",
          "kind": "ok",
          "note": "This binding matches orders from India only."
        },
        {
          "from": "qc",
          "to": "cons",
          "label": "consume",
          "note": "Consumers read from queues, never from exchanges."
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
          "kind": "warn",
          "note": "No queue is bound with key email."
        },
        {
          "at": "direct",
          "label": "message dropped",
          "kind": "err",
          "note": "Unroutable messages are dropped silently unless you publish with mandatory=true or set an alternate exchange."
        }
      ]
    }
  ]
};
