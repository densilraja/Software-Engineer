FLOWS["interview-prep/hr-salary-rounds"] = {
  "title": "Negotiating an offer",
  "nodes": [
    {
      "id": "you",
      "label": "You",
      "sub": "target 11 LPA",
      "icon": "🙋",
      "x": 120,
      "y": 260
    },
    {
      "id": "hr",
      "label": "HR",
      "sub": "band 9 to 12",
      "icon": "🧑‍💼",
      "x": 400,
      "y": 260
    },
    {
      "id": "offer",
      "label": "Offer",
      "sub": "written",
      "icon": "📄",
      "x": 680,
      "y": 120
    },
    {
      "id": "counter",
      "label": "Counter",
      "sub": "fixed + bonus",
      "icon": "⚖️",
      "x": 680,
      "y": 400
    },
    {
      "id": "sign",
      "label": "Accept",
      "sub": "then resign",
      "icon": "✅",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Negotiate",
      "steps": [
        {
          "from": "hr",
          "to": "you",
          "label": "expected CTC?",
          "note": "Give a researched range, bottom at your target.",
          "vars": {
            "Said": "10 to 12 LPA"
          }
        },
        {
          "from": "hr",
          "to": "offer",
          "label": "first offer",
          "note": "They come back near the bottom.",
          "vars": {
            "Offer": "9.5 LPA fixed"
          }
        },
        {
          "from": "you",
          "to": "counter",
          "label": "ask for 10.5 or a joining bonus",
          "note": "Polite, specific, tied to the notice buyout.",
          "vars": {
            "Asked": "10.5 fixed or ₹50k bonus"
          }
        },
        {
          "from": "counter",
          "to": "offer",
          "label": "revised",
          "note": "10.2 fixed plus ₹40k joining bonus.",
          "vars": {
            "Offer": "10.2 LPA + ₹40k"
          }
        },
        {
          "from": "offer",
          "to": "sign",
          "label": "in writing first",
          "note": "Accept, then resign.",
          "kind": "ok",
          "vars": {
            "Status": "offer letter signed"
          },
          "code": "\"Based on my research for this role in Bengaluru, I'm looking at 10 to 12 LPA fixed.\n I'm flexible on the split if the total works.\"",
          "lang": "text"
        }
      ]
    }
  ]
};
