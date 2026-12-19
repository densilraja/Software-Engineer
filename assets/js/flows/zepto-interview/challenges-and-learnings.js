FLOWS["zepto-interview/challenges-and-learnings"] = {
  "title": "The refresh token logout bug",
  "nodes": [
    {
      "id": "spa",
      "label": "SPA",
      "sub": "3 calls",
      "icon": "🧑",
      "x": 100,
      "y": 260
    },
    {
      "id": "c1",
      "label": "Call A",
      "sub": "401",
      "icon": "1️⃣",
      "x": 330,
      "y": 100
    },
    {
      "id": "c2",
      "label": "Call B",
      "sub": "401",
      "icon": "2️⃣",
      "x": 330,
      "y": 260
    },
    {
      "id": "c3",
      "label": "Call C",
      "sub": "401",
      "icon": "3️⃣",
      "x": 330,
      "y": 420
    },
    {
      "id": "ref",
      "label": "/auth/refresh",
      "sub": "rotation",
      "icon": "🔑",
      "x": 620,
      "y": 260
    },
    {
      "id": "fam",
      "label": "Token family",
      "sub": "revoked?",
      "icon": "🎟️",
      "x": 880,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "The bug",
      "steps": [
        {
          "from": "spa",
          "to": "c1",
          "label": "access token expired",
          "note": "Three API calls fail with 401 at the same moment."
        },
        {
          "from": "c1",
          "to": "ref",
          "label": "refresh with token T1",
          "note": "First refresh rotates T1 to T2."
        },
        {
          "from": "c2",
          "to": "ref",
          "label": "refresh with T1 again",
          "note": "T1 is already revoked, so it looks like a stolen token.",
          "kind": "err"
        },
        {
          "from": "ref",
          "to": "fam",
          "label": "revoke family",
          "note": "The user is logged out for no reason.",
          "kind": "err"
        }
      ]
    },
    {
      "name": "The fix",
      "steps": [
        {
          "from": "c1",
          "to": "ref",
          "label": "one shared refresh",
          "note": "The SPA keeps one in-flight refresh promise; B and C wait for it."
        },
        {
          "from": "ref",
          "to": "fam",
          "label": "rotate once",
          "note": "One rotation, three retries with the new access token.",
          "kind": "ok"
        }
      ]
    }
  ]
};
