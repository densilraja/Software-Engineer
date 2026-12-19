FLOWS["lld-problems/online-auction"] = {
  "title": "Concurrent bids and outbid alerts",
  "nodes": [
    {
      "id": "b1",
      "label": "Bidder A",
      "sub": "₹5,000",
      "icon": "🙋",
      "x": 100,
      "y": 120
    },
    {
      "id": "b2",
      "label": "Bidder B",
      "sub": "₹5,500",
      "icon": "🙋‍♂️",
      "x": 100,
      "y": 390
    },
    {
      "id": "auction",
      "label": "Auction",
      "sub": "highest bid, ends 9 PM",
      "icon": "🔨",
      "x": 420,
      "y": 250,
      "w": 190
    },
    {
      "id": "notify",
      "label": "Notifier",
      "sub": "observer",
      "icon": "🔔",
      "x": 750,
      "y": 120,
      "w": 140
    },
    {
      "id": "timer",
      "label": "Scheduler",
      "sub": "close at end time",
      "icon": "⏰",
      "x": 750,
      "y": 390,
      "w": 160
    },
    {
      "id": "winner",
      "label": "Winner",
      "sub": "order + payment",
      "icon": "🏆",
      "x": 920,
      "y": 250,
      "w": 130
    }
  ],
  "scenarios": [
    {
      "name": "Bidding",
      "steps": [
        {
          "from": "b1",
          "to": "auction",
          "label": "bid 5000",
          "kind": "ok",
          "note": "Accepted: higher than the current highest plus the minimum increment.",
          "vars": {
            "Highest": "₹5000 (A)"
          }
        },
        {
          "from": "b2",
          "to": "auction",
          "label": "bid 5500",
          "kind": "ok",
          "note": "Bids are placed under a lock so two bids can't both think they're highest.",
          "vars": {
            "Highest": "₹5500 (B)"
          }
        },
        {
          "from": "auction",
          "to": "notify",
          "label": "outbid event",
          "note": "The auction publishes an event when the highest bidder changes."
        },
        {
          "from": "notify",
          "to": "b1",
          "label": "you were outbid",
          "kind": "warn",
          "note": "Bidder A gets an alert.",
          "vars": {
            "A": "told outbid"
          }
        },
        {
          "from": "b1",
          "to": "auction",
          "label": "bid 5400",
          "kind": "err",
          "note": "Rejected: not higher than 5500.",
          "vars": {
            "Rejected": "₹5400"
          }
        },
        {
          "from": "timer",
          "to": "auction",
          "label": "9 PM: close",
          "note": "At the end time the auction closes; late bids are rejected.",
          "vars": {
            "Auction": "closed"
          }
        },
        {
          "from": "auction",
          "to": "winner",
          "label": "B wins at 5500",
          "kind": "ok",
          "note": "The winner is notified and asked to pay.",
          "vars": {
            "Winner": "B at ₹5500"
          }
        }
      ]
    }
  ]
};
