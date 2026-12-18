FLOWS["security/hashing-vs-encryption"] = {
  "title": "Hashing vs Encryption",
  "nodes": [
    {
      "id": "pw",
      "label": "Password",
      "sub": "plaintext",
      "icon": "🔤",
      "w": 152,
      "h": 62,
      "x": 170,
      "y": 260
    },
    {
      "id": "bc",
      "label": "BCrypt + Salt",
      "sub": "one-way slow",
      "icon": "#️⃣",
      "w": 152,
      "h": 62,
      "x": 500,
      "y": 260
    },
    {
      "id": "h",
      "label": "$2a$12$...",
      "sub": "stored hash",
      "icon": "🗄️",
      "kind": "db",
      "w": 152,
      "h": 62,
      "x": 830,
      "y": 260
    }
  ],
  "scenarios": [
    {
      "name": "Password storage",
      "steps": [
        {
          "from": "pw",
          "to": "bc",
          "label": "signup",
          "note": "Random salt is generated and combined with the password."
        },
        {
          "from": "bc",
          "to": "h",
          "label": "store hash",
          "kind": "ok",
          "note": "Even if the DB leaks, attackers cannot reverse the hash."
        }
      ]
    }
  ]
};
