FLOWS["lld/observer"] = {
  "title": "OrderService notifies its observers",
  "nodes": [
    {
      "id": "client",
      "label": "Checkout",
      "sub": "place(order)",
      "icon": "🛒",
      "x": 100,
      "y": 250
    },
    {
      "id": "subject",
      "label": "OrderService",
      "sub": "subject · listeners[]",
      "icon": "📣",
      "w": 190,
      "x": 380,
      "y": 250
    },
    {
      "id": "email",
      "label": "EmailReceipt",
      "sub": "observer",
      "icon": "📧",
      "w": 160,
      "x": 760,
      "y": 70
    },
    {
      "id": "loyalty",
      "label": "LoyaltyPoints",
      "sub": "observer",
      "icon": "🎁",
      "w": 160,
      "x": 760,
      "y": 200
    },
    {
      "id": "analytics",
      "label": "Analytics",
      "sub": "observer",
      "icon": "📈",
      "w": 160,
      "x": 760,
      "y": 330
    },
    {
      "id": "sms",
      "label": "SmsAlert",
      "sub": "subscribes later",
      "icon": "💬",
      "w": 160,
      "x": 760,
      "y": 455
    }
  ],
  "scenarios": [
    {
      "name": "Notify",
      "steps": [
        {
          "from": "client",
          "to": "subject",
          "label": "place(order #9002)",
          "note": "The subject changes state.",
          "vars": {
            "Order": "#9002"
          }
        },
        {
          "at": "subject",
          "label": "save, then notify all",
          "note": "It loops over registered listeners via the OrderListener interface."
        },
        {
          "from": "subject",
          "to": [
            "email",
            "loyalty",
            "analytics"
          ],
          "label": "onOrderPlaced(order)",
          "kind": "ok",
          "note": "Each observer reacts independently.",
          "vars": {
            "Notified": "email, loyalty, analytics"
          }
        }
      ]
    },
    {
      "name": "Subscribe",
      "steps": [
        {
          "from": "sms",
          "to": "subject",
          "label": "subscribe(this)",
          "note": "A new observer registers at runtime.",
          "vars": {
            "Observers": "4"
          }
        },
        {
          "from": "client",
          "to": "subject",
          "label": "place(order #9003)",
          "note": "Next state change."
        },
        {
          "from": "subject",
          "to": [
            "email",
            "loyalty",
            "analytics",
            "sms"
          ],
          "label": "notify 4 observers",
          "kind": "ok",
          "note": "OrderService code never changed.",
          "vars": {
            "Notified": "4",
            "Service_changes": "0"
          }
        },
        {
          "at": "analytics",
          "label": "throws?",
          "kind": "warn",
          "note": "Synchronous observers can slow or break the subject: use async events or isolate errors."
        }
      ]
    }
  ]
};
