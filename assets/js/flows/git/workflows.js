FLOWS["git/workflows"] = {
  "title": "Git Flow release vs trunk-based daily merges",
  "nodes": [
    {
      "id": "feat",
      "label": "feature/*",
      "sub": "",
      "icon": "🟢",
      "x": 110,
      "y": 100
    },
    {
      "id": "develop",
      "label": "develop",
      "sub": "integration",
      "icon": "🧪",
      "x": 360,
      "y": 100
    },
    {
      "id": "rel",
      "label": "release/2.9",
      "sub": "stabilise",
      "icon": "🚢",
      "x": 610,
      "y": 100
    },
    {
      "id": "main",
      "label": "main",
      "sub": "tags v2.9.0",
      "icon": "🌳",
      "x": 860,
      "y": 100
    },
    {
      "id": "hotfix",
      "label": "hotfix/*",
      "sub": "from main",
      "icon": "🩹",
      "x": 860,
      "y": 260
    },
    {
      "id": "small",
      "label": "small branch",
      "sub": "< 1 day",
      "icon": "🌱",
      "x": 110,
      "y": 420
    },
    {
      "id": "trunk",
      "label": "trunk (main)",
      "sub": "always green",
      "icon": "🌳",
      "w": 160,
      "x": 450,
      "y": 420
    },
    {
      "id": "flag",
      "label": "Feature flag",
      "sub": "off in prod",
      "icon": "🚩",
      "x": 800,
      "y": 420
    }
  ],
  "scenarios": [
    {
      "name": "Git Flow",
      "steps": [
        {
          "from": "feat",
          "to": "develop",
          "label": "merge feature",
          "note": "Features integrate into develop."
        },
        {
          "from": "develop",
          "to": "rel",
          "label": "cut release branch",
          "note": "Only bug fixes go into the release branch now."
        },
        {
          "from": "rel",
          "to": "main",
          "label": "merge + tag v2.9.0",
          "kind": "ok",
          "note": "Main holds released versions only.",
          "vars": {
            "Tag": "v2.9.0"
          }
        },
        {
          "from": "rel",
          "to": "develop",
          "label": "merge fixes back",
          "note": "Keep develop up to date."
        },
        {
          "from": "hotfix",
          "to": "main",
          "label": "urgent fix → v2.9.1",
          "kind": "warn",
          "note": "Hotfixes branch from main and merge into both main and develop.",
          "vars": {
            "Tag": "v2.9.1"
          }
        }
      ]
    },
    {
      "name": "Trunk-based",
      "steps": [
        {
          "from": "small",
          "to": "trunk",
          "label": "PR merged same day",
          "kind": "ok",
          "note": "Tiny changes integrate continuously; conflicts stay small."
        },
        {
          "from": "trunk",
          "to": "flag",
          "label": "half-built feature hidden",
          "note": "Incomplete work ships dark behind a flag."
        },
        {
          "from": "small",
          "to": "trunk",
          "label": "next slice merged",
          "kind": "ok",
          "note": "Repeat many times a day across the team."
        },
        {
          "from": "flag",
          "to": "trunk",
          "label": "flag on when ready",
          "kind": "ok",
          "note": "Release is a config change, decoupled from deploy.",
          "vars": {
            "Feature": "on via flag"
          }
        }
      ]
    }
  ]
};
