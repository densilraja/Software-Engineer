FLOWS["aws/rds-aurora"] = {
  "title": "Aurora: writes, reads from replicas and an AZ failover",
  "nodes": [
    {
      "id": "app",
      "label": "Spring app",
      "sub": "Hikari pool",
      "icon": "🖥️",
      "x": 100,
      "y": 120
    },
    {
      "id": "dns",
      "label": "Cluster endpoint",
      "sub": "DNS name",
      "icon": "🔗",
      "w": 170,
      "x": 100,
      "y": 330
    },
    {
      "id": "writer",
      "label": "Writer",
      "sub": "AZ-a",
      "icon": "✍️",
      "x": 380,
      "y": 120
    },
    {
      "id": "r1",
      "label": "Reader 1",
      "sub": "AZ-b",
      "icon": "📖",
      "x": 610,
      "y": 120
    },
    {
      "id": "r2",
      "label": "Reader 2",
      "sub": "AZ-c",
      "icon": "📖",
      "x": 840,
      "y": 120
    },
    {
      "id": "vol",
      "label": "Cluster volume",
      "sub": "6 copies · 3 AZs",
      "icon": "💽",
      "w": 220,
      "x": 610,
      "y": 330
    },
    {
      "id": "s3",
      "label": "S3 backups",
      "sub": "PITR, snapshots",
      "icon": "🪣",
      "x": 610,
      "y": 460
    }
  ],
  "scenarios": [
    {
      "name": "Write & read",
      "steps": [
        {
          "from": "app",
          "to": "writer",
          "label": "INSERT order",
          "note": "Writes go to the cluster (writer) endpoint."
        },
        {
          "from": "writer",
          "to": "vol",
          "label": "log records ×6",
          "note": "Aurora ships only redo log records to storage; a write is durable when 4 of 6 copies acknowledge.",
          "code": "-- quorum: write 4/6, read 3/6"
        },
        {
          "from": "vol",
          "to": "writer",
          "label": "ack (4/6)",
          "kind": "ok",
          "note": "Commit returns to the app."
        },
        {
          "from": "app",
          "to": "r1",
          "label": "SELECT via reader endpoint",
          "note": "Read-heavy queries go to the reader endpoint, which balances across replicas."
        },
        {
          "from": "vol",
          "to": "r1",
          "label": "same storage, lag ~10 ms",
          "kind": "ok",
          "note": "Readers share the volume, so they see data almost immediately."
        },
        {
          "from": "vol",
          "to": "s3",
          "label": "continuous backup",
          "note": "Backups stream to S3 for point-in-time restore."
        }
      ]
    },
    {
      "name": "Failover",
      "steps": [
        {
          "at": "writer",
          "label": "AZ-a outage",
          "kind": "err",
          "note": "The writer instance becomes unreachable."
        },
        {
          "at": "r1",
          "label": "promoted to writer",
          "kind": "warn",
          "note": "Aurora picks a replica by failover priority."
        },
        {
          "from": "dns",
          "to": "r1",
          "label": "endpoint now → AZ-b",
          "note": "The cluster endpoint's DNS record is updated (~30 s)."
        },
        {
          "from": "app",
          "to": "dns",
          "label": "reconnect & retry",
          "note": "The pool drops dead connections and reconnects using the same hostname."
        },
        {
          "from": "app",
          "to": "r1",
          "label": "writes resume",
          "kind": "ok",
          "note": "No data loss: the storage layer was never affected."
        }
      ]
    }
  ]
};
