FLOWS["dbms/nosql-cap"] = {
  "title": "Restaurant open or closed: a network split between Mumbai and Singapore",
  "nodes": [
    {
      "id": "client1",
      "label": "Client (Mumbai)",
      "sub": "writes x=2",
      "icon": "🧑",
      "w": 170,
      "x": 110,
      "y": 110
    },
    {
      "id": "client2",
      "label": "Client (Singapore)",
      "sub": "reads x",
      "icon": "🧑",
      "w": 180,
      "x": 110,
      "y": 400
    },
    {
      "id": "n1",
      "label": "Node A",
      "sub": "Mumbai",
      "icon": "🗄️",
      "x": 450,
      "y": 110
    },
    {
      "id": "n2",
      "label": "Node B",
      "sub": "Singapore",
      "icon": "🗄️",
      "x": 450,
      "y": 400
    },
    {
      "id": "link",
      "label": "Network link",
      "sub": "partitioned ✂️",
      "icon": "🔌",
      "w": 170,
      "x": 760,
      "y": 255
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "client1",
          "to": "n1",
          "label": "write x = 2",
          "note": "Both nodes hold x = 1 initially.",
          "vars": {
            "Node_A": "open (2)"
          }
        },
        {
          "from": "n1",
          "to": "link",
          "label": "replicate",
          "note": "The change travels to the other node."
        },
        {
          "from": "link",
          "to": "n2",
          "label": "x = 2",
          "kind": "ok",
          "note": "Replicas agree.",
          "vars": {
            "Node_B": "open (2)"
          }
        },
        {
          "from": "client2",
          "to": "n2",
          "label": "read → 2",
          "kind": "ok",
          "note": "Without partitions you get both C and A (PACELC: then trade latency vs consistency).",
          "vars": {
            "Read": "2"
          }
        }
      ]
    },
    {
      "name": "CP during partition",
      "steps": [
        {
          "at": "link",
          "label": "partition",
          "kind": "err",
          "note": "A and B can't talk.",
          "vars": {
            "Link": "down"
          }
        },
        {
          "from": "client1",
          "to": "n1",
          "label": "write x = 3",
          "note": "A has the majority/leader side.",
          "vars": {
            "Node_A": "3"
          }
        },
        {
          "from": "client2",
          "to": "n2",
          "label": "read x",
          "note": "B can't confirm it has the latest value."
        },
        {
          "from": "n2",
          "to": "client2",
          "label": "error / timeout",
          "kind": "warn",
          "note": "CP: sacrifice availability on the minority side to never return stale data (etcd, ZooKeeper).",
          "vars": {
            "Result": "error, never stale"
          }
        }
      ]
    },
    {
      "name": "AP during partition",
      "steps": [
        {
          "at": "link",
          "label": "partition",
          "kind": "err",
          "note": "Same split."
        },
        {
          "from": "client1",
          "to": "n1",
          "label": "write x = 3",
          "kind": "ok",
          "note": "Accepted locally.",
          "vars": {
            "Node_A": "3"
          }
        },
        {
          "from": "client2",
          "to": "n2",
          "label": "read x",
          "note": "B answers with what it has."
        },
        {
          "from": "n2",
          "to": "client2",
          "label": "x = 2 (stale)",
          "kind": "warn",
          "note": "AP: always respond, maybe stale (Cassandra, DynamoDB eventual reads).",
          "vars": {
            "Result": "2 (stale)"
          }
        },
        {
          "from": "link",
          "to": "n2",
          "label": "heal → x = 3",
          "kind": "ok",
          "note": "After the partition heals, replicas converge (eventual consistency).",
          "vars": {
            "Node_B": "3 (healed)"
          }
        }
      ]
    }
  ]
};
