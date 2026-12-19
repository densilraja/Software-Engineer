FLOWS["microservices/cqrs-event-sourcing"] = {
  "title": "Ravi's food wallet: write events, read a fast balance view",
  "nodes": [
    {
      "id": "ui",
      "label": "Ravi's app",
      "sub": "wallet",
      "icon": "📱",
      "x": 120,
      "y": 260
    },
    {
      "id": "cmd",
      "label": "Command handler",
      "sub": "pay from wallet",
      "icon": "🎛️",
      "x": 360,
      "y": 120
    },
    {
      "id": "agg",
      "label": "Wallet aggregate",
      "sub": "rules",
      "icon": "🧮",
      "x": 600,
      "y": 120
    },
    {
      "id": "store",
      "label": "Event store",
      "sub": "append only",
      "icon": "📚",
      "x": 840,
      "y": 260
    },
    {
      "id": "proj",
      "label": "Projection",
      "sub": "listener",
      "icon": "🔄",
      "x": 600,
      "y": 400
    },
    {
      "id": "read",
      "label": "Read model",
      "sub": "balance view",
      "icon": "📊",
      "x": 360,
      "y": 400
    }
  ],
  "scenarios": [
    {
      "name": "Pay ₹300 from wallet",
      "steps": [
        {
          "from": "ui",
          "to": "cmd",
          "label": "PayFromWallet ₹300",
          "note": "Ravi pays for dessert with his wallet. A command says what he wants to do.",
          "vars": {
            "Balance": "₹1000",
            "Events": "2"
          }
        },
        {
          "from": "store",
          "to": "agg",
          "label": "replay: Opened, Added ₹1000",
          "note": "The aggregate rebuilds the balance from past events."
        },
        {
          "at": "agg",
          "label": "1000 >= 300, allowed",
          "note": "Business rules are checked on the write side."
        },
        {
          "from": "agg",
          "to": "store",
          "label": "append WalletDebited ₹300",
          "note": "A new event that will never be changed or deleted.",
          "kind": "ok",
          "vars": {
            "Events": "3"
          }
        }
      ]
    },
    {
      "name": "Show the balance",
      "steps": [
        {
          "from": "store",
          "to": "proj",
          "label": "WalletDebited ₹300",
          "note": "The projection listens for new events."
        },
        {
          "from": "proj",
          "to": "read",
          "label": "balance = ₹700, add history line",
          "note": "A simple table shaped for the wallet screen.",
          "vars": {
            "Balance": "₹700"
          }
        },
        {
          "from": "ui",
          "to": "read",
          "label": "GET /wallet",
          "note": "Reads are fast and never replay events. They may be a few milliseconds behind.",
          "kind": "ok"
        },
        {
          "at": "proj",
          "label": "new \"monthly spend\" report?",
          "note": "Need a new screen? Replay all past events into a new read model. Nothing was thrown away."
        }
      ]
    }
  ]
};
