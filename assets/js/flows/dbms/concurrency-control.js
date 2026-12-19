FLOWS["dbms/concurrency-control"] = {
  "title": "Kitchen updates Biryani stock while the menu is being read",
  "nodes": [
    {
      "id": "reader",
      "label": "T-read",
      "sub": "snapshot @ 200",
      "icon": "👓",
      "w": 160,
      "x": 120,
      "y": 90
    },
    {
      "id": "writer",
      "label": "T-write (205)",
      "sub": "stock 10 → 9",
      "icon": "✍️",
      "w": 170,
      "x": 120,
      "y": 260
    },
    {
      "id": "writer2",
      "label": "T-write2",
      "sub": "also wants row",
      "icon": "✍️",
      "w": 160,
      "x": 120,
      "y": 430
    },
    {
      "id": "v1",
      "label": "Version v1",
      "sub": "stock 10 · xmin 100",
      "icon": "📄",
      "w": 180,
      "x": 520,
      "y": 140
    },
    {
      "id": "v2",
      "label": "Version v2",
      "sub": "stock 9 · xmin 205",
      "icon": "📄",
      "w": 180,
      "x": 520,
      "y": 360
    },
    {
      "id": "vacuum",
      "label": "VACUUM",
      "sub": "removes dead versions",
      "icon": "🧹",
      "w": 180,
      "x": 860,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "MVCC",
      "steps": [
        {
          "from": "writer",
          "to": "v2",
          "label": "UPDATE creates new version",
          "note": "The old version is kept; the row gets an exclusive lock.",
          "vars": {
            "New_version": "stock 9 (not committed)"
          }
        },
        {
          "from": "reader",
          "to": "v1",
          "label": "SELECT → 10",
          "kind": "ok",
          "note": "The reader's snapshot predates T205, so it reads v1 without waiting.",
          "vars": {
            "Reader_sees": "stock 10 (old version)"
          }
        },
        {
          "from": "writer2",
          "to": "v2",
          "label": "UPDATE same row → waits",
          "kind": "warn",
          "note": "Writers on the same row still conflict: T-write2 waits for the lock.",
          "vars": {
            "Writer_2": "waiting"
          }
        },
        {
          "at": "writer",
          "label": "COMMIT",
          "kind": "ok",
          "note": "New snapshots now see v2.",
          "vars": {
            "New_readers_see": "9"
          }
        },
        {
          "from": "vacuum",
          "to": "v1",
          "label": "no snapshot needs v1",
          "note": "Old versions are cleaned up later.",
          "vars": {
            "Old_version": "removed"
          }
        }
      ]
    },
    {
      "name": "Optimistic lock",
      "steps": [
        {
          "from": "writer",
          "to": "v1",
          "label": "read stock 10, version 3",
          "note": "Two admins open the same product.",
          "vars": {
            "Admin_1": "stock 10, v3"
          }
        },
        {
          "from": "writer2",
          "to": "v1",
          "label": "read stock 10, version 3",
          "note": "No locks are held while they edit.",
          "vars": {
            "Admin_2": "stock 10, v3"
          }
        },
        {
          "from": "writer",
          "to": "v2",
          "label": "UPDATE … WHERE version=3 → 1 row",
          "kind": "ok",
          "note": "First save wins and bumps version to 4.",
          "vars": {
            "Saved": "Admin 1",
            "Version": "4"
          }
        },
        {
          "from": "writer2",
          "to": "v2",
          "label": "UPDATE … WHERE version=3 → 0 rows",
          "kind": "err",
          "note": "The version changed: OptimisticLockException.",
          "vars": {
            "Admin_2": "0 rows updated"
          }
        },
        {
          "at": "writer2",
          "label": "reload and retry",
          "kind": "ok",
          "note": "No lost update, and nobody blocked anyone.",
          "vars": {
            "Admin_2": "reloads, sees v4"
          }
        }
      ]
    }
  ]
};
