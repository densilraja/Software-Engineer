FLOWS["kafka/offsets"] = {
  title: "Commit after processing → at-least-once; reset to replay",
  nodes: [
    { id: "part", label: "orders-0", sub: "log end = 10", icon: "📜", x: 120, y: 250 },
    { id: "cons", label: "Consumer", sub: "group billing", icon: "📥", x: 420, y: 250 },
    { id: "work", label: "Process", sub: "charge payment", icon: "💳", x: 420, y: 430 },
    { id: "off", label: "__consumer_offsets", sub: "billing/orders-0 = 4", icon: "🔖", w: 200, x: 780, y: 120 },
    { id: "admin", label: "Ops", sub: "reset-offsets", icon: "🛠️", x: 780, y: 400 }
  ],
  scenarios: [
    {
      name: "Normal",
      steps: [
        { from: "off", to: "cons", label: "start at committed 4", note: "Committed offset = next record to read. Lag = 10 − 4 = 6." },
        { from: "part", to: "cons", label: "poll → records 4..7", note: "" },
        { from: "cons", to: "work", label: "process 4..7", note: "Handle each record (idempotently)." },
        { from: "cons", to: "off", label: "commitSync → 8", kind: "ok", note: "Commit only after processing." }
      ]
    },
    {
      name: "Crash before commit",
      steps: [
        { from: "part", to: "cons", label: "poll → 8..9", note: "" },
        { from: "cons", to: "work", label: "process 8..9", note: "Payments charged…" },
        { at: "cons", label: "crash before commit", kind: "err", note: "" },
        { from: "off", to: "cons", label: "restart at 8 again", kind: "warn", note: "8..9 are delivered again → at-least-once. Idempotency prevents double charges." }
      ]
    },
    {
      name: "Replay",
      steps: [
        { from: "admin", to: "off", label: "reset --to-datetime yesterday", note: "With the group stopped, move offsets back." },
        { from: "off", to: "cons", label: "start at 0", note: "" },
        { from: "part", to: "cons", label: "re-read history", kind: "ok", note: "Records were never deleted, so you can reprocess after a bug fix." }
      ]
    }
  ]
};
