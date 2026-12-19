FLOWS["kafka/replication-isr"] = {
  "title": "Broker 1 dies at 9 PM and no order is lost",
  "nodes": [
    {
      "id": "prod",
      "label": "order-service",
      "sub": "producer",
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
      "label": "billing",
      "sub": "consumer",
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
          "label": "order #48213 at offset 500",
          "note": "Writes go to the partition leader on broker 1.",
          "vars": {
            "ISR": "1,2,3",
            "Leader": "broker 1"
          }
        },
        {
          "from": "f1",
          "to": "l",
          "label": "copies 500",
          "note": "Broker 2 is in sync and has it."
        },
        {
          "at": "f2",
          "label": "30 s behind, removed from ISR",
          "note": "Broker 3 is slow (busy disk), so it is dropped from the in sync list and does not hold up acks.",
          "kind": "warn",
          "vars": {
            "ISR": "1,2"
          }
        },
        {
          "from": "l",
          "to": "prod",
          "label": "ack (2 copies >= min.insync 2)",
          "note": "Two copies exist, so the order is acknowledged.",
          "kind": "ok"
        },
        {
          "from": "l",
          "to": "cons",
          "label": "readable up to 500",
          "note": "Billing only sees records that every in sync replica has."
        }
      ]
    },
    {
      "name": "Leader fails",
      "steps": [
        {
          "at": "l",
          "label": "broker 1 down",
          "note": "The machine hosting broker 1 fails.",
          "kind": "err",
          "vars": {
            "Leader": "none"
          }
        },
        {
          "from": "ctrl",
          "to": "f1",
          "label": "broker 2 becomes leader",
          "note": "Only an in sync replica can lead. Broker 2 has offset 500, so Ravi's order is safe.",
          "vars": {
            "Leader": "broker 2",
            "ISR": "2"
          }
        },
        {
          "from": "prod",
          "to": "f1",
          "label": "refresh metadata, continue",
          "note": "order-service switches to broker 2 within seconds.",
          "kind": "ok"
        },
        {
          "at": "f2",
          "label": "not allowed to lead",
          "note": "Picking the lagging broker 3 would silently lose the last orders. Unclean election is off."
        }
      ]
    }
  ]
};
