FLOWS["lld-problems/stack-overflow"] = {
  "title": "Ask, answer, vote, earn reputation",
  "nodes": [
    {
      "id": "asker",
      "label": "Asker",
      "sub": "User",
      "icon": "🙋",
      "x": 100,
      "y": 130
    },
    {
      "id": "q",
      "label": "Question",
      "sub": "title, body, tags",
      "icon": "❓",
      "x": 380,
      "y": 130,
      "w": 160
    },
    {
      "id": "helper",
      "label": "Answerer",
      "sub": "User",
      "icon": "🧑‍💻",
      "x": 100,
      "y": 380
    },
    {
      "id": "a",
      "label": "Answer",
      "sub": "votes, accepted",
      "icon": "💡",
      "x": 380,
      "y": 380,
      "w": 150
    },
    {
      "id": "vote",
      "label": "VoteService",
      "sub": "one vote per user",
      "icon": "👍",
      "x": 680,
      "y": 260,
      "w": 160
    },
    {
      "id": "rep",
      "label": "Reputation",
      "sub": "+10 up, +15 accept",
      "icon": "🏅",
      "x": 900,
      "y": 260,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Q&A cycle",
      "steps": [
        {
          "from": "asker",
          "to": "q",
          "label": "ask(title, body, [java])",
          "note": "A user posts a question with tags.",
          "vars": {
            "Question": "1, tag java"
          }
        },
        {
          "from": "helper",
          "to": "a",
          "label": "answer(q, text)",
          "note": "Another user answers it.",
          "vars": {
            "Answers": "1"
          }
        },
        {
          "from": "asker",
          "to": "vote",
          "label": "upvote(answer)",
          "note": "Votes go through one service that checks each user votes once per post."
        },
        {
          "from": "vote",
          "to": "rep",
          "label": "+10 to answerer",
          "kind": "ok",
          "note": "The answer's author gains reputation.",
          "vars": {
            "Rep": "+10"
          }
        },
        {
          "from": "asker",
          "to": "a",
          "label": "accept",
          "kind": "ok",
          "note": "The asker accepts the answer: +15 reputation and the answer is pinned.",
          "vars": {
            "Rep": "+25 total, accepted"
          }
        },
        {
          "from": "helper",
          "to": "vote",
          "label": "upvote own answer",
          "kind": "err",
          "note": "Voting on your own post is rejected.",
          "vars": {
            "Self_vote": "rejected"
          }
        }
      ]
    }
  ]
};
