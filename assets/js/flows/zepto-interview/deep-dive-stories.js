FLOWS["zepto-interview/deep-dive-stories"] = {
  "title": "Telling a story with STAR",
  "nodes": [
    {
      "id": "s",
      "label": "Situation",
      "sub": "the context",
      "icon": "📍",
      "x": 120,
      "y": 260
    },
    {
      "id": "t",
      "label": "Task",
      "sub": "what had to be true",
      "icon": "🎯",
      "x": 340,
      "y": 260
    },
    {
      "id": "a",
      "label": "Action",
      "sub": "what you built",
      "icon": "🛠️",
      "x": 560,
      "y": 260
    },
    {
      "id": "r",
      "label": "Result",
      "sub": "proof + numbers",
      "icon": "📊",
      "x": 780,
      "y": 260
    },
    {
      "id": "to",
      "label": "Trade-off",
      "sub": "honest limit",
      "icon": "⚖️",
      "x": 780,
      "y": 430
    }
  ],
  "scenarios": [
    {
      "name": "Story 1: stock race",
      "steps": [
        {
          "from": "s",
          "to": "t",
          "label": "last units sell in seconds",
          "note": "Read, check, update was not safe under concurrency."
        },
        {
          "from": "t",
          "to": "a",
          "label": "never oversell",
          "note": "Row locks in product id order, reserve on order, commit on payment."
        },
        {
          "from": "a",
          "to": "r",
          "label": "12 buyers, 5 units, 5 orders",
          "note": "Testcontainers test with a CountDownLatch proves it.",
          "kind": "ok"
        },
        {
          "from": "r",
          "to": "to",
          "label": "hot rows serialise",
          "note": "Fine now; Redis gate for flash sales later."
        }
      ]
    }
  ]
};
