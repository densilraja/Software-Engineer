FLOWS["microservices/cqrs-event-sourcing"] = {
  "title": "Commands append events; projections build read models",
  "nodes": [
    {
      "id": "ui",
      "label": "Banking app",
      "sub": "",
      "icon": "📱",
      "x": 90,
      "y": 250
    },
    {
      "id": "cmd",
      "label": "Command handler",
      "sub": "Withdraw ₹300",
      "icon": "✍️",
      "w": 180,
      "x": 330,
      "y": 100
    },
    {
      "id": "agg",
      "label": "Account aggregate",
      "sub": "replay → balance",
      "icon": "🧮",
      "w": 190,
      "x": 640,
      "y": 100
    },
    {
      "id": "store",
      "label": "Event store",
      "sub": "append-only",
      "icon": "📜",
      "w": 160,
      "x": 880,
      "y": 250
    },
    {
      "id": "proj",
      "label": "Projection",
      "sub": "event consumer",
      "icon": "🔁",
      "w": 160,
      "x": 640,
      "y": 400
    },
    {
      "id": "read",
      "label": "Read model",
      "sub": "balances, statements",
      "icon": "📊",
      "w": 190,
      "x": 330,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Command side",
      "steps": [
        {
          "from": "ui",
          "to": "cmd",
          "label": "Withdraw ₹300",
          "note": "A command expresses intent."
        },
        {
          "from": "store",
          "to": "agg",
          "label": "load: Opened, +1000",
          "note": "The aggregate rebuilds state by replaying its events (or from a snapshot)."
        },
        {
          "at": "agg",
          "label": "balance 1000 ≥ 300 ✓",
          "kind": "ok",
          "note": "Business rules are checked on the write model."
        },
        {
          "from": "agg",
          "to": "store",
          "label": "append MoneyWithdrawn(300)",
          "kind": "ok",
          "note": "A new immutable event."
        }
      ]
    },
    {
      "name": "Query side",
      "steps": [
        {
          "from": "store",
          "to": "proj",
          "label": "MoneyWithdrawn(300)",
          "note": "Projections subscribe to new events."
        },
        {
          "from": "proj",
          "to": "read",
          "label": "balance = 700, add statement line",
          "note": "A denormalized view tailored to the screen."
        },
        {
          "from": "ui",
          "to": "read",
          "label": "GET /accounts/42",
          "kind": "ok",
          "note": "Reads never touch the event store; they may lag by milliseconds."
        },
        {
          "at": "proj",
          "label": "new report? replay all events",
          "kind": "ok",
          "note": "Brand-new read models can be built from history."
        }
      ]
    }
  ]
};
