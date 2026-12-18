FLOWS["dbms/nosql-cap"] = {
  "title": "A network partition: CP refuses, AP answers stale",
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
          "note": "Both nodes hold x = 1 initially."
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
          "note": "Replicas agree."
        },
        {
          "from": "client2",
          "to": "n2",
          "label": "read → 2",
          "kind": "ok",
          "note": "Without partitions you get both C and A (PACELC: then trade latency vs consistency)."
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
          "note": "A and B can't talk."
        },
        {
          "from": "client1",
          "to": "n1",
          "label": "write x = 3",
          "note": "A has the majority/leader side."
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
          "note": "CP: sacrifice availability on the minority side to never return stale data (etcd, ZooKeeper)."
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
          "note": "Accepted locally."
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
          "note": "AP: always respond, maybe stale (Cassandra, DynamoDB eventual reads)."
        },
        {
          "from": "link",
          "to": "n2",
          "label": "heal → x = 3",
          "kind": "ok",
          "note": "After the partition heals, replicas converge (eventual consistency)."
        }
      ]
    }
  ]
};
