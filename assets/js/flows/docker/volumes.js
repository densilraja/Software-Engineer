FLOWS["docker/volumes"] = {
  "title": "Upgrading MySQL without losing the food app's orders",
  "nodes": [
    {
      "id": "db1",
      "label": "mysql 8.0",
      "sub": "old container",
      "icon": "🐘",
      "x": 120,
      "y": 120
    },
    {
      "id": "layer",
      "label": "Writable layer",
      "sub": "deleted with container",
      "icon": "📝",
      "w": 190,
      "x": 120,
      "y": 380
    },
    {
      "id": "vol",
      "label": "Volume mysqldata",
      "sub": "/var/lib/docker/volumes",
      "icon": "💾",
      "w": 200,
      "x": 480,
      "y": 250
    },
    {
      "id": "db2",
      "label": "mysql 8.4",
      "sub": "new container",
      "icon": "🐘",
      "x": 840,
      "y": 120
    },
    {
      "id": "bind",
      "label": "Bind mount",
      "sub": "./config → /app/config:ro",
      "icon": "📂",
      "w": 220,
      "x": 840,
      "y": 380
    }
  ],
  "scenarios": [
    {
      "name": "No volume",
      "steps": [
        {
          "from": "db1",
          "to": "layer",
          "label": "INSERT orders",
          "note": "Without a volume, data files go into the container's writable layer.",
          "vars": {
            "Orders_saved": "48,213"
          }
        },
        {
          "at": "db1",
          "label": "docker rm db",
          "note": "The team removes the container to upgrade."
        },
        {
          "at": "layer",
          "label": "data gone",
          "note": "All 48,213 orders are gone with it.",
          "kind": "err",
          "vars": {
            "Orders_saved": "0"
          }
        }
      ]
    },
    {
      "name": "Named volume",
      "steps": [
        {
          "from": "db1",
          "to": "vol",
          "label": "-v mysqldata:/var/lib/mysql",
          "note": "Data files are written to the volume instead.",
          "vars": {
            "Orders_saved": "48,213"
          }
        },
        {
          "at": "db1",
          "label": "docker rm db (upgrade)",
          "note": "The old container is removed."
        },
        {
          "from": "db2",
          "to": "vol",
          "label": "mount same volume",
          "note": "The new MySQL container sees every order.",
          "kind": "ok"
        },
        {
          "from": "bind",
          "to": "db2",
          "label": "read only config from host",
          "note": "Bind mounts suit config files and local source code."
        }
      ]
    }
  ]
};
