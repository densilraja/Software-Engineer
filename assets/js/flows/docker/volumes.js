FLOWS["docker/volumes"] = {
  "title": "Data lost in the writable layer vs kept in a named volume",
  "nodes": [
    {
      "id": "db1",
      "label": "postgres v1",
      "sub": "container",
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
      "label": "Volume pgdata",
      "sub": "/var/lib/docker/volumes",
      "icon": "💾",
      "w": 200,
      "x": 480,
      "y": 250
    },
    {
      "id": "db2",
      "label": "postgres v2",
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
          "label": "INSERT … (data files)",
          "note": "Without a volume, data lands in the container's writable layer."
        },
        {
          "at": "db1",
          "label": "docker rm db",
          "kind": "err",
          "note": "Removing the container deletes its writable layer…"
        },
        {
          "at": "layer",
          "label": "data gone",
          "kind": "err",
          "note": "…and every row with it."
        }
      ]
    },
    {
      "name": "Named volume",
      "steps": [
        {
          "from": "db1",
          "to": "vol",
          "label": "-v pgdata:/var/lib/postgresql/data",
          "note": "Data files are written to the volume instead."
        },
        {
          "at": "db1",
          "label": "docker rm db (upgrade)",
          "kind": "warn",
          "note": "The container is replaced…"
        },
        {
          "from": "db2",
          "to": "vol",
          "label": "mount same volume",
          "kind": "ok",
          "note": "…and the new container sees all the data."
        },
        {
          "from": "bind",
          "to": "db2",
          "label": "read-only config from host",
          "note": "Bind mounts are handy for local config and source code."
        }
      ]
    }
  ]
};
