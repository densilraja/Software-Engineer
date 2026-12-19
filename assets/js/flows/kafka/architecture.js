FLOWS["kafka/architecture"] = {
  "title": "How order-service finds the right broker for its events",
  "nodes": [
    {
      "id": "prod",
      "label": "order-service",
      "sub": "producer",
      "icon": "📤",
      "x": 120,
      "y": 150
    },
    {
      "id": "cons",
      "label": "billing group",
      "sub": "consumers",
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
      "name": "Produce and consume",
      "steps": [
        {
          "from": "ctrl",
          "to": "b1",
          "label": "who leads which partition",
          "note": "The KRaft controllers keep the cluster map: order-events partition 0 is led by broker 1, partition 1 by broker 2.",
          "vars": {
            "Topic": "order-events",
            "Leader_P1": "broker 2"
          }
        },
        {
          "from": "prod",
          "to": "b1",
          "label": "bootstrap: send me metadata",
          "note": "order-service starts with just one broker address in its config."
        },
        {
          "from": "b1",
          "to": "prod",
          "label": "P0 on B1, P1 on B2",
          "note": "It learns the full map in one response and caches it."
        },
        {
          "from": "prod",
          "to": "b2",
          "label": "OrderPlaced #48213 to P1",
          "note": "From now on it sends events straight to each partition's leader. No central router."
        },
        {
          "from": "b2",
          "to": "b3",
          "label": "follower copies",
          "note": "Broker 3 keeps a copy of partition 1."
        },
        {
          "from": "cons",
          "to": "b2",
          "label": "fetch P1 from offset 812",
          "note": "The billing consumers pull from the leader at their own pace. Events stay on disk after they are read.",
          "kind": "ok",
          "vars": {
            "Billing_offset": "812"
          }
        }
      ]
    }
  ]
};
