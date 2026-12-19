FLOWS["lld-problems/facebook"] = {
  "title": "Friends, a post with privacy, and notifications",
  "nodes": [
    {
      "id": "me",
      "label": "You",
      "sub": "author",
      "icon": "🧑",
      "x": 100,
      "y": 250
    },
    {
      "id": "post",
      "label": "Post",
      "sub": "privacy: FRIENDS",
      "icon": "📝",
      "x": 360,
      "y": 120,
      "w": 150
    },
    {
      "id": "graph",
      "label": "Friends",
      "sub": "two-way",
      "icon": "🕸️",
      "x": 360,
      "y": 400,
      "w": 140
    },
    {
      "id": "friend",
      "label": "Friend",
      "sub": "can see",
      "icon": "🙂",
      "x": 680,
      "y": 120,
      "w": 130
    },
    {
      "id": "stranger",
      "label": "Stranger",
      "sub": "cannot see",
      "icon": "🙅",
      "x": 680,
      "y": 400,
      "w": 140
    },
    {
      "id": "notif",
      "label": "Notifications",
      "sub": "like, comment",
      "icon": "🔔",
      "x": 900,
      "y": 250,
      "w": 150
    }
  ],
  "scenarios": [
    {
      "name": "Post and react",
      "steps": [
        {
          "from": "me",
          "to": "post",
          "label": "create (FRIENDS)",
          "note": "A post has an author, content and a privacy level.",
          "vars": {
            "Privacy": "FRIENDS"
          }
        },
        {
          "from": "post",
          "to": "graph",
          "label": "who can see?",
          "note": "Visibility is checked against the friend list."
        },
        {
          "from": "post",
          "to": "friend",
          "label": "in feed",
          "kind": "ok",
          "note": "Friends see it in their feed.",
          "vars": {
            "Seen_by": "friends"
          }
        },
        {
          "from": "post",
          "to": "stranger",
          "label": "hidden",
          "kind": "err",
          "note": "A non-friend gets nothing, even with the post id.",
          "vars": {
            "Stranger": "nothing"
          }
        },
        {
          "from": "friend",
          "to": "post",
          "label": "like + comment",
          "kind": "ok",
          "note": "Likes are one per user; comments can have replies.",
          "vars": {
            "Likes": "1",
            "Comments": "1"
          }
        },
        {
          "from": "post",
          "to": "notif",
          "label": "notify author",
          "kind": "ok",
          "note": "The author is notified (Observer).",
          "vars": {
            "Author": "notified"
          }
        }
      ]
    }
  ]
};
