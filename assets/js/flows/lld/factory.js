FLOWS["lld/factory"] = {
  "title": "A notifier factory picks the right implementation",
  "nodes": [
    {
      "id": "client",
      "label": "OrderService",
      "sub": "notify customer",
      "icon": "🛒",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "factory",
      "label": "NotifierFactory",
      "sub": "Map<Channel, Notifier>",
      "icon": "🏭",
      "w": 200,
      "x": 440,
      "y": 250
    },
    {
      "id": "email",
      "label": "EmailNotifier",
      "sub": "",
      "icon": "📧",
      "w": 160,
      "x": 800,
      "y": 80
    },
    {
      "id": "sms",
      "label": "SmsNotifier",
      "sub": "",
      "icon": "💬",
      "w": 160,
      "x": 800,
      "y": 220
    },
    {
      "id": "push",
      "label": "PushNotifier",
      "sub": "",
      "icon": "📲",
      "w": 160,
      "x": 800,
      "y": 360
    },
    {
      "id": "wa",
      "label": "WhatsAppNotifier",
      "sub": "added later",
      "icon": "🟢",
      "w": 180,
      "x": 800,
      "y": 470
    }
  ],
  "scenarios": [
    {
      "name": "Create",
      "steps": [
        {
          "from": "client",
          "to": "factory",
          "label": "get(SMS)",
          "note": "The client asks for behaviour, not a concrete class."
        },
        {
          "at": "factory",
          "label": "lookup SMS",
          "note": "The factory knows which implementation serves the channel."
        },
        {
          "from": "factory",
          "to": "sms",
          "label": "return SmsNotifier",
          "kind": "ok",
          "note": "Returned as the Notifier interface.",
          "vars": {
            "Got": "SmsNotifier"
          }
        },
        {
          "from": "client",
          "to": "sms",
          "label": "send(\"+91…\", \"Order shipped\")",
          "kind": "ok",
          "note": "OrderService never mentions SmsNotifier.",
          "vars": {
            "SMS": "\"Order shipped\""
          }
        }
      ]
    },
    {
      "name": "Extend",
      "steps": [
        {
          "at": "wa",
          "label": "@Component, channel()=WHATSAPP",
          "note": "A new implementation is added."
        },
        {
          "from": "wa",
          "to": "factory",
          "label": "registered at startup",
          "kind": "ok",
          "note": "The registry factory collects all Notifier beans; no edits.",
          "vars": {
            "Channels": "SMS, Email, WhatsApp"
          }
        },
        {
          "from": "client",
          "to": "factory",
          "label": "get(WHATSAPP)",
          "note": "Existing callers get the new channel automatically.",
          "vars": {
            "Got": "WhatsAppNotifier"
          }
        }
      ]
    }
  ]
};
