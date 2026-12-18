FLOWS["kafka/replication-isr"] = {
  "title": "RF=3, min.insync.replicas=2: lose a broker, keep the data",
  "nodes": [
    {
      "id": "prod",
      "label": "Producer",
      "sub": "acks=all",
      "icon": "📤",
      "x": 110,
      "y": 250
    },
    {
      "id": "l",
      "label": "Broker 1",
      "sub": "leader · ISR",
      "icon": "👑",
      "x": 420,
      "y": 110
    },
    {
      "id": "f1",
      "label": "Broker 2",
      "sub": "follower · ISR",
      "icon": "📋",
      "x": 420,
      "y": 270,
      "w": 160
    },
    {
      "id": "f2",
      "label": "Broker 3",
      "sub": "follower · lagging",
      "icon": "🐢",
      "x": 420,
      "y": 430,
      "w": 170
    },
    {
      "id": "ctrl",
      "label": "Controller",
      "sub": "elects leaders",
      "icon": "🧠",
      "x": 760,
      "y": 110
    },
    {
      "id": "cons",
      "label": "Consumer",
      "sub": "reads ≤ high watermark",
      "icon": "📥",
      "w": 190,
      "x": 760,
      "y": 350
    }
  ],
  "scenarios": [
    {
      "name": "Write path",
      "steps": [
        {
          "from": "prod",
          "to": "l",
          "label": "record @ offset 500",
          "note": "Writes go to the leader."
        },
        {
          "from": "f1",
          "to": "l",
          "label": "fetch → has 500",
          "note": "In-sync follower copies it."
        },
        {
          "at": "f2",
          "label": "30s behind → out of ISR",
          "kind": "warn",
          "note": "Lagging replicas are dropped from the ISR, so they don't block acks."
        },
        {
          "from": "l",
          "to": "prod",
          "label": "ack (ISR = {1,2} ≥ 2)",
          "kind": "ok",
          "note": "Min.insync.replicas=2 satisfied."
        },
        {
          "from": "l",
          "to": "cons",
          "label": "high watermark = 500",
          "kind": "ok",
          "note": "Consumers only see records replicated to all ISR members."
        }
      ]
    },
    {
      "name": "Leader fails",
      "steps": [
        {
          "at": "l",
          "label": "broker 1 down",
          "kind": "err",
          "note": "Broker 1 down"
        },
        {
          "from": "ctrl",
          "to": "f1",
          "label": "elect broker 2 (in ISR)",
          "kind": "ok",
          "note": "Only an in-sync replica can lead — it has offset 500, nothing acknowledged is lost."
        },
        {
          "from": "prod",
          "to": "f1",
          "label": "metadata refresh → new leader",
          "note": "Clients move to the new leader."
        },
        {
          "at": "f2",
          "label": "not eligible (unclean election off)",
          "kind": "warn",
          "note": "Electing the lagging replica would silently lose data."
        }
      ]
    }
  ]
};
