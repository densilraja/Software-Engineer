FLOWS["backend-patterns/webflux-vs-virtual-threads"] = {
  "title": "Virtual Threads unmounting during DB wait",
  "nodes": [
    {
      "id": "vt",
      "label": "10k Virtual Threads",
      "sub": "cheap (~1KB)",
      "icon": "🪶",
      "w": 154,
      "h": 62,
      "x": 165,
      "y": 260
    },
    {
      "id": "ct",
      "label": "8 Carrier Threads",
      "sub": "OS CPU cores",
      "icon": "⚙️",
      "w": 154,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "db",
      "label": "DB / HTTP I/O",
      "sub": "unmounts cleanly",
      "icon": "🗄️",
      "kind": "db",
      "w": 154,
      "h": 62,
      "x": 835,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Mount & unmount",
      "steps": [
        {
          "from": "vt",
          "to": "ct",
          "label": "mount & run",
          "note": "Virtual thread mounts onto one of 8 carrier OS threads.",
          "vars": {
            "OS_Threads": "8",
            "Active_Reqs": "5000"
          }
        },
        {
          "from": "ct",
          "to": "db",
          "label": "I/O wait -> unmount",
          "kind": "ok",
          "note": "While waiting for DB, virtual thread unmounts so carrier runs another request!",
          "vars": {
            "Carrier_Busy": "100%"
          }
        },
        {
          "from": "db",
          "to": "vt",
          "label": "data ready -> resume",
          "kind": "ok",
          "note": "Resumes smoothly with plain readable Spring MVC code.",
          "vars": {
            "RAM": "Low"
          }
        }
      ]
    }
  ]
};
