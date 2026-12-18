FLOWS["linux/permissions-ownership"] = {
  "title": "Decoding -rwxr-xr-- (754)",
  "nodes": [
    {
      "id": "u",
      "label": "User: rwx",
      "sub": "4+2+1 = 7",
      "icon": "👤",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "g",
      "label": "Group: r-x",
      "sub": "4+0+1 = 5",
      "icon": "👥",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "o",
      "label": "Other: r--",
      "sub": "4+0+0 = 4",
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
          "label": "owner matches → 7",
          "kind": "ok",
          "note": "Owner can read, write and execute."
        },
        {
          "at": "g",
          "label": "group matches → 5",
          "note": "Group members can read and execute."
        },
        {
          "at": "o",
          "label": "everyone else → 4",
          "note": "Others can only read."
        }
      ]
    }
  ]
};
