FLOWS["kubernetes/statefulsets"] = {
  "title": "Running Kafka for order events as a StatefulSet",
  "nodes": [
    {
      "id": "sts",
      "label": "StatefulSet kafka",
      "sub": "replicas: 3",
      "icon": "📋",
      "w": 180,
      "x": 120,
      "y": 250
    },
    {
      "id": "k0",
      "label": "kafka-0",
      "sub": "kafka-0.kafka-headless",
      "icon": "🟢",
      "w": 190,
      "x": 450,
      "y": 90
    },
    {
      "id": "k1",
      "label": "kafka-1",
      "sub": "kafka-1.kafka-headless",
      "icon": "🟢",
      "w": 190,
      "x": 450,
      "y": 250
    },
    {
      "id": "k2",
      "label": "kafka-2",
      "sub": "kafka-2.kafka-headless",
      "icon": "🟢",
      "w": 190,
      "x": 450,
      "y": 410
    },
    {
      "id": "d0",
      "label": "data-kafka-0",
      "sub": "PVC 100Gi",
      "icon": "💽",
      "x": 800,
      "y": 90
    },
    {
      "id": "d1",
      "label": "data-kafka-1",
      "sub": "PVC 100Gi",
      "icon": "💽",
      "x": 800,
      "y": 250
    },
    {
      "id": "d2",
      "label": "data-kafka-2",
      "sub": "PVC 100Gi",
      "icon": "💽",
      "x": 800,
      "y": 410
    }
  ],
  "scenarios": [
    {
      "name": "Ordered start",
      "steps": [
        {
          "from": "sts",
          "to": "k0",
          "label": "create kafka-0",
          "note": "Pods are created one at a time, in order.",
          "vars": {
            "Brokers": "1"
          }
        },
        {
          "from": "k0",
          "to": "d0",
          "label": "own PVC",
          "note": "VolumeClaimTemplates gives each pod its own claim."
        },
        {
          "from": "sts",
          "to": "k1",
          "label": "kafka-0 Ready → create kafka-1",
          "note": "The next pod starts only when the previous is Ready.",
          "vars": {
            "Brokers": "2"
          }
        },
        {
          "from": "k1",
          "to": "d1",
          "label": "own PVC",
          "note": "Own PVC"
        },
        {
          "from": "sts",
          "to": "k2",
          "label": "create kafka-2",
          "note": "Create kafka-2",
          "vars": {
            "Brokers": "3"
          }
        },
        {
          "from": "k2",
          "to": "d2",
          "label": "own PVC",
          "kind": "ok",
          "note": "Each broker has a stable DNS name for peers and clients."
        }
      ]
    },
    {
      "name": "Pod replaced",
      "steps": [
        {
          "at": "k1",
          "label": "node fails",
          "kind": "err",
          "note": "Kafka-1 is lost.",
          "vars": {
            "Brokers": "2 (kafka-1 lost)"
          }
        },
        {
          "from": "sts",
          "to": "k1",
          "label": "recreate kafka-1 (same name)",
          "note": "Unlike a Deployment, it comes back with the same identity…"
        },
        {
          "from": "k1",
          "to": "d1",
          "label": "re-attach data-kafka-1",
          "kind": "ok",
          "note": "…and the same disk, so it rejoins with its data.",
          "vars": {
            "Brokers": "3",
            "Data": "kept"
          }
        }
      ]
    }
  ]
};
