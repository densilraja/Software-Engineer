FLOWS["kafka/commands"] = {
  "title": "Hands-on: create the order-events topic and watch an order go through",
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
      "label": "order-events",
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
          "note": "Create the topic the food app will use.",
          "vars": {
            "Partitions": "6",
            "Messages": "0"
          }
        },
        {
          "from": "prod",
          "to": "topic",
          "label": "48213:{\"status\":\"PLACED\"}",
          "note": "Send Ravi's order with parse.key=true so the order id is the key.",
          "vars": {
            "Messages": "1"
          }
        },
        {
          "from": "topic",
          "to": "cons",
          "label": "--group billing",
          "note": "Read it as a member of the billing group. You see the key, value and offset."
        },
        {
          "from": "cli",
          "to": "grp",
          "label": "--describe --group billing",
          "note": "Check lag: how far billing is behind the latest event.",
          "vars": {
            "Lag": "0"
          }
        },
        {
          "from": "grp",
          "to": "topic",
          "label": "--reset-offsets --to-earliest",
          "note": "Stop the consumers, rewind, and replay every order again, for example after fixing a billing bug.",
          "kind": "ok"
        }
      ]
    }
  ]
};
