FLOWS["lld-problems/pub-sub"] = {
  "title": "Publishing to a topic with independent subscribers",
  "nodes": [
    {
      "id": "pub",
      "label": "Publisher",
      "sub": "order-service",
      "icon": "📤",
      "x": 100,
      "y": 250,
      "w": 150
    },
    {
      "id": "broker",
      "label": "Broker",
      "sub": "topics",
      "icon": "🏢",
      "x": 350,
      "y": 250,
      "w": 130
    },
    {
      "id": "topic",
      "label": "Topic: orders",
      "sub": "append-only list",
      "icon": "📜",
      "x": 600,
      "y": 250,
      "w": 170
    },
    {
      "id": "s1",
      "label": "EmailSub",
      "sub": "offset 41",
      "icon": "📧",
      "x": 880,
      "y": 100,
      "w": 140
    },
    {
      "id": "s2",
      "label": "AnalyticsSub",
      "sub": "offset 38",
      "icon": "📊",
      "x": 880,
      "y": 250,
      "w": 150
    },
    {
      "id": "s3",
      "label": "SlowSub",
      "sub": "own thread",
      "icon": "🐢",
      "x": 880,
      "y": 400,
      "w": 140
    }
  ],
  "scenarios": [
    {
      "name": "Publish",
      "steps": [
        {
          "from": "pub",
          "to": "broker",
          "label": "publish(orders, m42)",
          "note": "The publisher only knows the topic name, not who listens."
        },
        {
          "from": "broker",
          "to": "topic",
          "label": "append, offset 42",
          "kind": "ok",
          "note": "The message is stored with a sequence number (offset).",
          "vars": {
            "Offset": "42"
          }
        },
        {
          "from": "topic",
          "to": "s1",
          "label": "deliver",
          "kind": "ok",
          "note": "Each subscriber reads from its own offset on its own thread.",
          "vars": {
            "Sub_1": "at 42"
          }
        },
        {
          "from": "topic",
          "to": "s2",
          "label": "catch up 39..42",
          "kind": "ok",
          "note": "A subscriber that fell behind reads several messages to catch up.",
          "vars": {
            "Sub_2": "39 to 42"
          }
        },
        {
          "from": "topic",
          "to": "s3",
          "label": "deliver",
          "kind": "warn",
          "note": "A slow subscriber doesn't block the others, because delivery is per subscriber."
        },
        {
          "at": "s3",
          "label": "crash, restart at offset",
          "kind": "ok",
          "note": "On restart it resumes from its committed offset, so nothing is lost.",
          "vars": {
            "Sub_3": "resumes at its offset"
          }
        }
      ]
    }
  ]
};
