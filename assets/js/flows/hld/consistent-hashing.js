FLOWS["hld/consistent-hashing"] = {
  "title": "Spreading cart keys over cache nodes, then adding one at sale time",
  "nodes": [
    {
      "id": "a",
      "label": "Node A",
      "sub": "pos 10",
      "icon": "🅰️",
      "x": 500,
      "y": 60
    },
    {
      "id": "b",
      "label": "Node B",
      "sub": "pos 40",
      "icon": "🅱️",
      "x": 860,
      "y": 260
    },
    {
      "id": "c",
      "label": "Node C",
      "sub": "pos 75",
      "icon": "©️",
      "x": 140,
      "y": 260
    },
    {
      "id": "d",
      "label": "Node D (new)",
      "sub": "pos 58",
      "icon": "🆕",
      "w": 160,
      "x": 500,
      "y": 460
    },
    {
      "id": "k1",
      "label": "key user:7",
      "sub": "hash 33",
      "icon": "🔑",
      "x": 760,
      "y": 90
    },
    {
      "id": "k2",
      "label": "key cart:9",
      "sub": "hash 52",
      "icon": "🔑",
      "x": 760,
      "y": 430
    },
    {
      "id": "k3",
      "label": "key sess:3",
      "sub": "hash 90",
      "icon": "🔑",
      "x": 240,
      "y": 90
    },
    {
      "id": "k4",
      "label": "key img:5",
      "sub": "hash 66",
      "icon": "🔑",
      "x": 240,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Lookup",
      "steps": [
        {
          "from": "k1",
          "to": "b",
          "label": "33, next clockwise is B(40)",
          "note": "Each key and node sits on a 0 to 100 ring (simplified).",
          "vars": {
            "Nodes": "3",
            "Keys_moved": "0"
          }
        },
        {
          "from": "k2",
          "to": "c",
          "label": "52, goes to C(75)",
          "note": "Walk clockwise to the first node."
        },
        {
          "from": "k4",
          "to": "c",
          "label": "66, goes to C(75)",
          "note": "C owns (40, 75]."
        },
        {
          "from": "k3",
          "to": "a",
          "label": "90, wraps to A(10)",
          "note": "Past the top, wrap around.",
          "kind": "ok"
        }
      ]
    },
    {
      "name": "Add node D for the sale",
      "steps": [
        {
          "at": "d",
          "label": "D joins at 58",
          "note": "Ops add a cache node before a big sale.",
          "vars": {
            "Nodes": "4"
          }
        },
        {
          "from": "k2",
          "to": "d",
          "label": "52 now on D",
          "note": "Only keys in (40, 58] move to D.",
          "vars": {
            "Keys_moved": "1 of 4"
          }
        },
        {
          "from": "k4",
          "to": "c",
          "label": "66 still on C",
          "note": "Everything else stays."
        },
        {
          "from": "k1",
          "to": "b",
          "label": "33 still on B",
          "note": "About 1/N of keys move. With hash % N, about 75% would move and the cache would be cold during the sale.",
          "kind": "ok"
        }
      ]
    }
  ]
};
