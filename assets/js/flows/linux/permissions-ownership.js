FLOWS["linux/permissions-ownership"] = {
  "title": "Who can touch deploy.sh (754)?",
  "nodes": [
    {
      "id": "u",
      "label": "Owner deployer: rwx",
      "sub": "7",
      "icon": "👤",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "g",
      "label": "Group devops: r-x",
      "sub": "5",
      "icon": "👥",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "o",
      "label": "Everyone else: r--",
      "sub": "4",
      "icon": "🌐",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Access check",
      "steps": [
        {
          "at": "u",
          "label": "owner matches, 7",
          "note": "The deployer user can read, edit and run the deploy script.",
          "vars": {
            "Owner": "rwx"
          }
        },
        {
          "at": "g",
          "label": "group matches, 5",
          "note": "DevOps team members can read and run it, not change it.",
          "vars": {
            "Group": "r-x"
          }
        },
        {
          "at": "o",
          "label": "anyone else, 4",
          "note": "Other users can only read it. The app user cannot change how deploys work.",
          "kind": "ok",
          "vars": {
            "Others": "r--"
          }
        }
      ]
    }
  ]
};
