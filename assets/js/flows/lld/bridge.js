FLOWS["lld/bridge"] = {
  "title": "Order alerts: what to say vs how to send it",
  "nodes": [
    {
      "id": "client",
      "label": "Order events",
      "sub": "client",
      "icon": "🧑‍💻",
      "x": 110,
      "y": 260,
      "w": 160
    },
    {
      "id": "abs",
      "label": "Notification",
      "sub": "abstraction",
      "icon": "🔔",
      "x": 380,
      "y": 260,
      "w": 160
    },
    {
      "id": "alert",
      "label": "UrgentAlert",
      "sub": "refined abstraction",
      "icon": "🚨",
      "x": 380,
      "y": 90,
      "w": 170
    },
    {
      "id": "remind",
      "label": "Reminder",
      "sub": "refined abstraction",
      "icon": "⏰",
      "x": 380,
      "y": 430,
      "w": 170
    },
    {
      "id": "chan",
      "label": "Channel",
      "sub": "implementor interface",
      "icon": "🌉",
      "x": 680,
      "y": 260,
      "w": 180
    },
    {
      "id": "sms",
      "label": "SmsChannel",
      "sub": "implementation",
      "icon": "💬",
      "x": 900,
      "y": 140,
      "w": 150
    },
    {
      "id": "email",
      "label": "EmailChannel",
      "sub": "implementation",
      "icon": "📧",
      "x": 900,
      "y": 380,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Send",
      "steps": [
        {
          "from": "client",
          "to": "alert",
          "label": "new UrgentAlert(sms)",
          "note": "The client picks what kind of message (UrgentAlert) and how it travels (SMS) separately.",
          "vars": {
            "Type": "UrgentAlert",
            "Channel": "SMS"
          }
        },
        {
          "from": "alert",
          "to": "abs",
          "label": "extends Notification",
          "note": "UrgentAlert decides the content: prefix \"URGENT\", retry three times.",
          "vars": {
            "Text": "\"URGENT: rider is waiting\""
          }
        },
        {
          "from": "abs",
          "to": "chan",
          "label": "channel.deliver(text)",
          "note": "The abstraction holds a reference to a Channel. That reference is the bridge."
        },
        {
          "from": "chan",
          "to": "sms",
          "label": "SMS gateway",
          "kind": "ok",
          "note": "The SMS implementation does the actual sending.",
          "vars": {
            "Sent_via": "SMS"
          }
        },
        {
          "from": "remind",
          "to": "email",
          "label": "Reminder + Email",
          "kind": "ok",
          "note": "Any notification type works with any channel. 2 types × 2 channels need 4 small classes, not 4 combined subclasses (and adding WhatsApp adds one class, not two).",
          "vars": {
            "Combos": "4 from 4 classes"
          }
        }
      ]
    }
  ]
};
