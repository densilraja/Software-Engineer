FLOWS["spring-boot/spring-batch"] = {
  "title": "Nightly payout import crashes and restarts",
  "nodes": [
    {
      "id": "file",
      "label": "CSV file",
      "sub": "2,000,000 rows",
      "icon": "📄",
      "x": 110,
      "y": 260
    },
    {
      "id": "rd",
      "label": "ItemReader",
      "sub": "FlatFile",
      "icon": "📖",
      "x": 330,
      "y": 120
    },
    {
      "id": "pr",
      "label": "ItemProcessor",
      "sub": "row to Payout",
      "icon": "⚙️",
      "x": 560,
      "y": 120
    },
    {
      "id": "wr",
      "label": "ItemWriter",
      "sub": "JDBC batch",
      "icon": "✍️",
      "x": 790,
      "y": 120
    },
    {
      "id": "db",
      "label": "MySQL",
      "sub": "payout table",
      "icon": "🗄️",
      "x": 790,
      "y": 400
    },
    {
      "id": "repo",
      "label": "JobRepository",
      "sub": "progress",
      "icon": "📒",
      "x": 450,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Run",
      "steps": [
        {
          "from": "file",
          "to": "rd",
          "label": "read 1,000",
          "note": "One chunk is read.",
          "vars": {
            "Chunk": "1 of 2,000"
          }
        },
        {
          "from": "rd",
          "to": "pr",
          "label": "process",
          "note": "Each row becomes a Payout; 2 bad rows skipped.",
          "kind": "warn",
          "vars": {
            "Skipped": "2"
          }
        },
        {
          "from": "pr",
          "to": "wr",
          "label": "write 998",
          "note": "One JDBC batch, one transaction."
        },
        {
          "from": "wr",
          "to": "db",
          "label": "commit",
          "note": "Chunk committed."
        },
        {
          "from": "wr",
          "to": "repo",
          "label": "save progress",
          "note": "read_count stored with the commit.",
          "vars": {
            "Read": "1,400,000 at 2:14 AM"
          }
        },
        {
          "at": "db",
          "label": "crash",
          "note": "The pod is killed during chunk 1,401.",
          "kind": "fail",
          "vars": {
            "Status": "FAILED"
          }
        }
      ]
    },
    {
      "name": "Restart",
      "steps": [
        {
          "from": "repo",
          "to": "rd",
          "label": "restart instance",
          "note": "The reader jumps to row 1,400,001.",
          "vars": {
            "Resumed_at": "1,400,001"
          }
        },
        {
          "from": "wr",
          "to": "db",
          "label": "finish",
          "note": "Remaining 600 chunks written.",
          "kind": "ok",
          "vars": {
            "Status": "COMPLETED",
            "Written": "1,999,820"
          },
          "code": "return new StepBuilder(\"importStep\", repo)\n    .<SettlementRow, Payout>chunk(1_000, tx)\n    .reader(reader).processor(processor).writer(writer)\n    .faultTolerant().skip(FlatFileParseException.class).skipLimit(100)\n    .build();",
          "lang": "java"
        }
      ]
    }
  ]
};
