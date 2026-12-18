FLOWS["hld/consistent-hashing"] = {
  "title": "Keys on a hash ring, and adding a node",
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
          "label": "33 → next clockwise: B(40)",
          "note": "Positions are hashes on a 0–100 ring (simplified)."
        },
        {
          "from": "k2",
          "to": "c",
          "label": "52 → C(75)",
          "note": "Walk clockwise to the first node."
        },
        {
          "from": "k4",
          "to": "c",
          "label": "66 → C(75)",
          "note": "C owns the arc (40, 75]."
        },
        {
          "from": "k3",
          "to": "a",
          "label": "90 → wraps to A(10)",
          "kind": "ok",
          "note": "Past the top, wrap around the ring."
        }
      ]
    },
    {
      "name": "Add node D",
      "steps": [
        {
          "at": "d",
          "label": "D joins at 58",
          "note": "D takes over part of C's arc: (40, 58]."
        },
        {
          "from": "k2",
          "to": "d",
          "label": "52 → now D",
          "kind": "warn",
          "note": "Only keys in (40, 58] move."
        },
        {
          "from": "k4",
          "to": "c",
          "label": "66 → still C",
          "kind": "ok",
          "note": "Everything else stays put."
        },
        {
          "from": "k1",
          "to": "b",
          "label": "33 → still B",
          "kind": "ok",
          "note": "About 1/N of keys move, versus ~75% with hash % N."
        }
      ]
    }
  ]
};
