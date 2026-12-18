FLOWS["elasticsearch/shards-replicas"] = {
  "title": "Shards spread data, replicas survive node loss",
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
      "label": "Client",
      "sub": "search/index",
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
          "label": "search",
          "note": "3 primary shards with 1 replica each: 6 shard copies spread so no node holds both copies of the same shard."
        },
        {
          "from": "n1",
          "to": "n2",
          "label": "query shard 1",
          "note": "Searches fan out to one copy of every shard; replicas also add read capacity."
        },
        {
          "from": "n1",
          "to": "n3",
          "label": "query shard 2",
          "kind": "ok",
          "note": "Results are merged on the coordinating node."
        }
      ]
    },
    {
      "name": "Node 2 dies",
      "steps": [
        {
          "at": "n2",
          "label": "down",
          "kind": "err",
          "note": "Primary P1 and replica R2 are lost with the node."
        },
        {
          "from": "master",
          "to": "n1",
          "label": "promote R1 → P1",
          "kind": "warn",
          "note": "The master promotes the replica of shard 1 on node 1 to primary. Cluster health goes yellow (no replica for some shards)."
        },
        {
          "from": "master",
          "to": "n3",
          "label": "rebuild replicas",
          "kind": "ok",
          "note": "New replicas are copied to the remaining nodes and health returns to green. No data was lost."
        }
      ]
    }
  ]
};
