FLOWS["kafka/commands"] = {
  "title": "Create a topic, produce, consume in a group, check lag, replay",
  "nodes": [
    {
      "id": "cli",
      "label": "kafka CLI tools",
      "sub": "/opt/kafka/bin",
      "icon": "⌨️",
      "w": 170,
      "x": 120,
      "y": 250
    },
    {
      "id": "topic",
      "label": "orders",
      "sub": "6 partitions",
      "icon": "📜",
      "x": 450,
      "y": 250
    },
    {
      "id": "prod",
      "label": "console-producer",
      "sub": "key:value",
      "icon": "📤",
      "w": 170,
      "x": 450,
      "y": 70
    },
    {
      "id": "cons",
      "label": "console-consumer",
      "sub": "--group billing",
      "icon": "📥",
      "w": 180,
      "x": 820,
      "y": 250
    },
    {
      "id": "grp",
      "label": "consumer-groups",
      "sub": "--describe / --reset",
      "icon": "🔖",
      "w": 190,
      "x": 450,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Practice",
      "steps": [
        {
          "from": "cli",
          "to": "topic",
          "label": "kafka-topics.sh --create --partitions 6",
          "note": "Kafka-topics.sh --create --partitions 6"
        },
        {
          "from": "prod",
          "to": "topic",
          "label": "order-1001:{\"status\":\"PAID\"}",
          "note": "Parse.key=true so the key picks the partition."
        },
        {
          "from": "topic",
          "to": "cons",
          "label": "--group billing --property print.offset=true",
          "kind": "ok",
          "note": "Consume as a group member."
        },
        {
          "from": "cli",
          "to": "grp",
          "label": "--describe --group billing → LAG",
          "note": "Lag per partition."
        },
        {
          "from": "grp",
          "to": "topic",
          "label": "--reset-offsets --to-earliest --execute",
          "kind": "warn",
          "note": "With consumers stopped, rewind to replay everything."
        }
      ]
    }
  ]
};
