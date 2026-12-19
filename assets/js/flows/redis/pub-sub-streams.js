FLOWS["redis/pub-sub-streams"] = {
  "title": "Telling other services \"order placed\": Pub/Sub vs Streams",
  "nodes": [
    {
      "id": "pub",
      "label": "order-service",
      "sub": "publisher",
      "icon": "🛒",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "chan",
      "label": "Channel",
      "sub": "order.created",
      "icon": "📢",
      "x": 400,
      "y": 90
    },
    {
      "id": "s1",
      "label": "live dashboard",
      "sub": "online",
      "icon": "🟢",
      "x": 700,
      "y": 50,
      "w": 150
    },
    {
      "id": "s2",
      "label": "SMS service",
      "sub": "offline",
      "icon": "⚫",
      "x": 900,
      "y": 140,
      "w": 150
    },
    {
      "id": "stream",
      "label": "Stream orders",
      "sub": "stored",
      "icon": "📚",
      "w": 160,
      "x": 400,
      "y": 380
    },
    {
      "id": "w1",
      "label": "sms worker 1",
      "icon": "👷",
      "w": 170,
      "x": 720,
      "y": 300,
      "sub": "group sms"
    },
    {
      "id": "w2",
      "label": "sms worker 2",
      "icon": "👷",
      "w": 170,
      "x": 720,
      "y": 450,
      "sub": "group sms"
    }
  ],
  "scenarios": [
    {
      "name": "Pub/Sub",
      "steps": [
        {
          "from": "pub",
          "to": "chan",
          "label": "PUBLISH orders #48213",
          "note": "Sent only to subscribers connected right now.",
          "vars": {
            "Stored": "no"
          }
        },
        {
          "from": "chan",
          "to": "s1",
          "label": "delivered",
          "note": "The live dashboard gets it."
        },
        {
          "from": "chan",
          "to": "s2",
          "label": "lost",
          "note": "The SMS service was restarting, so Ravi never gets his SMS. No storage, no replay.",
          "kind": "err"
        }
      ]
    },
    {
      "name": "Streams",
      "steps": [
        {
          "from": "pub",
          "to": "stream",
          "label": "XADD orders * id 48213",
          "note": "The message is stored with an id.",
          "vars": {
            "Stored": "yes",
            "Pending": "0"
          }
        },
        {
          "from": "w1",
          "to": "stream",
          "label": "XREADGROUP sms",
          "note": "Worker 1 takes it.",
          "vars": {
            "Pending": "1"
          }
        },
        {
          "at": "w1",
          "label": "crash before XACK",
          "note": "It stays in the pending list.",
          "kind": "warn"
        },
        {
          "from": "w2",
          "to": "stream",
          "label": "XAUTOCLAIM after 60 s",
          "note": "Worker 2 claims the stuck message."
        },
        {
          "from": "w2",
          "to": "stream",
          "label": "XACK",
          "note": "SMS sent and acknowledged. Ravi gets his SMS.",
          "kind": "ok",
          "vars": {
            "Pending": "0"
          }
        }
      ]
    }
  ]
};
