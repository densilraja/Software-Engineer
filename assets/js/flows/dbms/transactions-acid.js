FLOWS["dbms/transactions-acid"] = {
  "title": "A transfer with WAL: commit, and crash recovery",
  "nodes": [
    {
      "id": "app",
      "label": "Bank app",
      "sub": "transfer ₹500",
      "icon": "🏦",
      "w": 160,
      "x": 110,
      "y": 250
    },
    {
      "id": "engine",
      "label": "DB engine",
      "sub": "buffer pool",
      "icon": "⚙️",
      "w": 160,
      "x": 400,
      "y": 250
    },
    {
      "id": "wal",
      "label": "WAL",
      "sub": "append-only log",
      "icon": "📜",
      "x": 700,
      "y": 90
    },
    {
      "id": "pages",
      "label": "Data pages",
      "sub": "accounts table",
      "icon": "🗄️",
      "w": 160,
      "x": 700,
      "y": 410
    },
    {
      "id": "disk",
      "label": "Disk (fsync)",
      "sub": "durable",
      "icon": "💽",
      "w": 160,
      "x": 900,
      "y": 250
    }
  ],
  "scenarios": [
    {
      "name": "Commit",
      "steps": [
        {
          "from": "app",
          "to": "engine",
          "label": "BEGIN; debit #1 −500",
          "note": "Changes are made in memory (buffer pool)."
        },
        {
          "from": "engine",
          "to": "wal",
          "label": "log: #1 balance 1500→1000",
          "note": "Each change is described in the write-ahead log first."
        },
        {
          "from": "app",
          "to": "engine",
          "label": "credit #2 +500",
          "note": "Second update."
        },
        {
          "from": "engine",
          "to": "wal",
          "label": "log: #2 200→700, COMMIT",
          "note": "The commit record is appended."
        },
        {
          "from": "wal",
          "to": "disk",
          "label": "fsync",
          "kind": "ok",
          "note": "Only the sequential log must reach disk before replying: fast and durable."
        },
        {
          "from": "engine",
          "to": "app",
          "label": "COMMIT ok",
          "kind": "ok",
          "note": "Data pages are written lazily later (checkpoint)."
        },
        {
          "from": "engine",
          "to": "pages",
          "label": "checkpoint flush",
          "note": "Dirty pages go to disk in the background."
        }
      ]
    },
    {
      "name": "Crash mid-transfer",
      "steps": [
        {
          "from": "app",
          "to": "engine",
          "label": "debit #1 −500",
          "note": "First update logged."
        },
        {
          "at": "engine",
          "label": "💥 power loss before COMMIT",
          "kind": "err",
          "note": "The credit never happened."
        },
        {
          "from": "disk",
          "to": "engine",
          "label": "restart: read WAL",
          "note": "Recovery scans the log."
        },
        {
          "at": "wal",
          "label": "no COMMIT record for tx",
          "kind": "warn",
          "note": "The transaction is incomplete."
        },
        {
          "from": "engine",
          "to": "pages",
          "label": "undo debit",
          "kind": "ok",
          "note": "Atomicity: account #1 is back to 1500."
        }
      ]
    }
  ]
};
