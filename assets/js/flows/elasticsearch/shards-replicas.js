FLOWS["elasticsearch/shards-replicas"] = {
  "title": "A search node dies during dinner and search keeps working",
  "nodes": [
    {
      "id": "n1",
      "label": "Node 1",
      "sub": "P0, R1",
      "icon": "🖥️",
      "x": 200,
      "y": 140
    },
    {
      "id": "n2",
      "label": "Node 2",
      "sub": "P1, R2",
      "icon": "🖥️",
      "x": 500,
      "y": 140
    },
    {
      "id": "n3",
      "label": "Node 3",
      "sub": "P2, R0",
      "icon": "🖥️",
      "x": 800,
      "y": 140
    },
    {
      "id": "master",
      "label": "Master node",
      "sub": "cluster state",
      "icon": "👑",
      "x": 500,
      "y": 420
    },
    {
      "id": "client",
      "label": "catalog-service",
      "sub": "searches",
      "icon": "👥",
      "x": 150,
      "y": 420,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Normal",
      "steps": [
        {
          "from": "client",
          "to": "n1",
          "label": "search \"pizza\"",
          "note": "3 primary shards, 1 replica each, spread over 3 nodes.",
          "vars": {
            "Health": "green",
            "Nodes": "3"
          }
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "query shard 1",
          "note": "The search fans out to one copy of every shard."
        },
        {
          "from": "n1",
          "to": "n3",
          "label": "query shard 2",
          "note": "Results are merged on node 1.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Node 2 dies",
      "steps": [
        {
          "at": "n2",
          "label": "down",
          "note": "Node 2's VM fails at 8:30 PM. Its primary P1 and replica R2 are gone.",
          "kind": "err",
          "vars": {
            "Health": "yellow",
            "Nodes": "2"
          }
        },
        {
          "from": "master",
          "to": "n1",
          "label": "promote R1 to P1",
          "note": "The replica of shard 1 on node 1 becomes the primary. Searches still return everything."
        },
        {
          "from": "master",
          "to": "n3",
          "label": "rebuild replicas",
          "note": "New replicas are copied to the remaining nodes.",
          "kind": "ok",
          "vars": {
            "Health": "green"
          }
        }
      ]
    }
  ]
};
