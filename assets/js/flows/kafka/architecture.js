FLOWS["kafka/architecture"] = {
  "title": "Bootstrap, metadata, then talk to partition leaders directly",
  "groups": [
    {
      "label": "Kafka cluster",
      "x": 290,
      "y": 30,
      "w": 420,
      "h": 460
    }
  ],
  "nodes": [
    {
      "id": "prod",
      "label": "Producer",
      "sub": "order service",
      "icon": "📤",
      "x": 120,
      "y": 150
    },
    {
      "id": "cons",
      "label": "Consumer group",
      "sub": "billing",
      "icon": "📥",
      "w": 160,
      "x": 880,
      "y": 250
    },
    {
      "id": "ctrl",
      "label": "KRaft controllers",
      "sub": "metadata quorum",
      "icon": "🧠",
      "w": 180,
      "x": 500,
      "y": 90
    },
    {
      "id": "b1",
      "label": "Broker 1",
      "sub": "leader orders-0",
      "icon": "🖥️",
      "w": 160,
      "x": 400,
      "y": 260
    },
    {
      "id": "b2",
      "label": "Broker 2",
      "sub": "leader orders-1",
      "icon": "🖥️",
      "w": 160,
      "x": 600,
      "y": 260
    },
    {
      "id": "b3",
      "label": "Broker 3",
      "sub": "followers",
      "icon": "🖥️",
      "w": 160,
      "x": 500,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Produce & consume",
      "steps": [
        {
          "from": "ctrl",
          "to": "b1",
          "label": "partition leadership",
          "note": "Controllers keep metadata: which broker leads which partition."
        },
        {
          "from": "prod",
          "to": "b1",
          "label": "bootstrap: metadata?",
          "note": "The client connects to any bootstrap broker."
        },
        {
          "from": "b1",
          "to": "prod",
          "label": "orders-0 → B1, orders-1 → B2",
          "note": "Metadata response lists partition leaders."
        },
        {
          "from": "prod",
          "to": "b2",
          "label": "produce to orders-1",
          "note": "The producer sends batches straight to the leader."
        },
        {
          "from": "b2",
          "to": "b3",
          "label": "followers replicate",
          "note": "Followers fetch from the leader."
        },
        {
          "from": "cons",
          "to": "b2",
          "label": "fetch orders-1 from offset 812",
          "kind": "ok",
          "note": "Consumers pull at their own pace; records remain on disk after reading."
        }
      ]
    }
  ]
};
