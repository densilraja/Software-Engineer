FLOWS["lld/prototype"] = {
  "title": "Copying a configured object instead of building it again",
  "nodes": [
    {
      "id": "client",
      "label": "CampaignService",
      "sub": "needs 50 similar coupons",
      "icon": "🧑‍💻",
      "x": 120,
      "y": 260,
      "w": 200
    },
    {
      "id": "reg",
      "label": "Prototype registry",
      "sub": "\"diwali\" → template",
      "icon": "🗂️",
      "x": 440,
      "y": 120,
      "w": 190
    },
    {
      "id": "proto",
      "label": "Coupon template",
      "sub": "rules, limits, styling",
      "icon": "🎟️",
      "x": 780,
      "y": 120,
      "w": 190
    },
    {
      "id": "copy",
      "label": "Coupon copy",
      "sub": "own code + expiry",
      "icon": "📄",
      "x": 780,
      "y": 380,
      "w": 170
    },
    {
      "id": "shared",
      "label": "Shared list",
      "sub": "excludedCategories",
      "icon": "⚠️",
      "x": 440,
      "y": 400,
      "w": 170
    }
  ],
  "scenarios": [
    {
      "name": "Clone",
      "steps": [
        {
          "from": "client",
          "to": "reg",
          "label": "get(\"diwali\")",
          "note": "The service looks up a ready-made template instead of building a coupon from scratch."
        },
        {
          "from": "reg",
          "to": "proto",
          "label": "template",
          "note": "The template already has all its rules and limits set.",
          "vars": {
            "Template": "diwali"
          }
        },
        {
          "from": "proto",
          "to": "copy",
          "label": "copy()",
          "kind": "ok",
          "note": "A copy is made through a copy constructor. It costs far less than loading all rules from the database again."
        },
        {
          "at": "copy",
          "label": "setCode(\"DIWALI-7Q2\")",
          "kind": "ok",
          "note": "Only the fields that differ are changed on the copy.",
          "vars": {
            "Code": "DIWALI-7Q2"
          }
        },
        {
          "from": "copy",
          "to": "shared",
          "label": "shallow copy shares list",
          "kind": "err",
          "note": "If the copy is shallow, changing its excluded categories also changes the template. Deep-copy mutable fields.",
          "vars": {
            "Bug": "template list changed too"
          }
        }
      ]
    }
  ]
};
