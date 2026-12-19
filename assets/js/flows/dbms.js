FLOWS["dbms"] = {
  "title": "How the food app's database finds Ravi and saves his wallet payment",
  "nodes": [
    {
      "id": "app",
      "label": "Application",
      "sub": "JDBC / ORM",
      "icon": "💻",
      "x": 100,
      "y": 260
    },
    {
      "id": "parser",
      "label": "Parser",
      "sub": "syntax → AST",
      "icon": "🔤",
      "x": 320,
      "y": 90
    },
    {
      "id": "optimizer",
      "label": "Optimizer",
      "sub": "cost-based plan",
      "icon": "🧮",
      "x": 560,
      "y": 90
    },
    {
      "id": "executor",
      "label": "Executor",
      "sub": "runs the plan",
      "icon": "⚙️",
      "x": 800,
      "y": 90
    },
    {
      "id": "index",
      "label": "B+ tree index",
      "sub": "idx_users_email",
      "icon": "🌲",
      "x": 800,
      "y": 270
    },
    {
      "id": "buffer",
      "label": "Buffer pool",
      "sub": "pages in RAM",
      "icon": "🧠",
      "x": 560,
      "y": 270
    },
    {
      "id": "lock",
      "label": "Lock / MVCC",
      "sub": "isolation",
      "icon": "🔒",
      "x": 320,
      "y": 270
    },
    {
      "id": "wal",
      "label": "WAL / redo log",
      "sub": "append-only",
      "icon": "📝",
      "x": 320,
      "y": 440
    },
    {
      "id": "disk",
      "label": "Data files",
      "sub": "heap pages",
      "icon": "💽",
      "kind": "db",
      "x": 800,
      "y": 440
    }
  ],
  "scenarios": [
    {
      "name": "SELECT with an index",
      "steps": [
        {
          "from": "app",
          "to": "parser",
          "label": "SELECT * FROM users WHERE email=?",
          "note": "A prepared statement arrives.",
          "vars": {
            "Query": "find user by email"
          }
        },
        {
          "from": "parser",
          "to": "optimizer",
          "label": "query tree",
          "note": "Syntax and names are checked, then the tree is handed to the planner."
        },
        {
          "at": "optimizer",
          "label": "Index Scan cost=8 vs Seq Scan cost=1840",
          "note": "The cost-based optimizer uses table statistics.",
          "vars": {
            "Plan": "Index Scan (cost 8, not 1840)"
          }
        },
        {
          "from": "optimizer",
          "to": "executor",
          "label": "plan",
          "note": "The executor runs the chosen plan."
        },
        {
          "from": "executor",
          "to": "index",
          "label": "search 'a@x.com'",
          "note": "B+ tree lookup: root → internal → leaf in O(log n), usually 3–4 page reads for millions of rows.",
          "vars": {
            "Index_levels": "3 pages"
          }
        },
        {
          "from": "index",
          "to": "buffer",
          "label": "page 9131?",
          "note": "Pages are read through the buffer pool."
        },
        {
          "from": "disk",
          "to": "buffer",
          "label": "load page",
          "slow": true,
          "note": "On a miss the page is read from disk and cached (LRU-ish eviction).",
          "vars": {
            "Buffer_pool": "page 9131 cached"
          }
        },
        {
          "from": "buffer",
          "to": "executor",
          "label": "row",
          "kind": "ok",
          "note": "The leaf entry points to the row (heap TID in Postgres, primary key in InnoDB)."
        },
        {
          "from": "executor",
          "to": "app",
          "label": "1 row",
          "kind": "ok",
          "note": "Result set is returned.",
          "vars": {
            "Rows": "1 (Ravi)"
          }
        }
      ]
    },
    {
      "name": "UPDATE + COMMIT",
      "steps": [
        {
          "from": "app",
          "to": "lock",
          "label": "BEGIN; UPDATE accounts…",
          "note": "A transaction starts.",
          "vars": {
            "Tx": "open: wallet -₹598"
          }
        },
        {
          "from": "lock",
          "to": "buffer",
          "label": "modify page",
          "note": "The change is made to the page in memory only, which makes it a dirty page.",
          "vars": {
            "Page": "changed in memory"
          }
        },
        {
          "from": "buffer",
          "to": "wal",
          "label": "redo record",
          "note": "Write-ahead logging: the log record describing the change must hit disk before the data page does."
        },
        {
          "from": "app",
          "to": "wal",
          "label": "COMMIT",
          "note": "On commit, the WAL is fsync'ed.",
          "vars": {
            "WAL": "fsynced"
          }
        },
        {
          "from": "wal",
          "to": "app",
          "label": "committed",
          "kind": "ok",
          "note": "The client gets success even though the data file has not been updated yet.",
          "vars": {
            "Ravi_sees": "payment done"
          }
        },
        {
          "from": "buffer",
          "to": "disk",
          "label": "checkpoint flush",
          "slow": true,
          "note": "Later a checkpoint writes dirty pages in the background.",
          "vars": {
            "Data_file": "updated later"
          }
        }
      ]
    }
  ]
};
