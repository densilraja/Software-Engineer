FLOWS["security/hashing-vs-encryption"] = {
  "title": "Storing Ravi's password safely",
  "nodes": [
    {
      "id": "pw",
      "label": "Password",
      "sub": "Ravi@2026",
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
          "note": "A random salt is added and BCrypt runs 4,096 rounds (cost 12), about 250 ms on purpose.",
          "vars": {
            "Stored": "-",
            "Reversible": "no"
          }
        },
        {
          "from": "bc",
          "to": "h",
          "label": "store hash only",
          "note": "Only the hash is saved. If the database leaks, attackers cannot turn it back into Ravi@2026, and the salt stops lookup tables.",
          "kind": "ok",
          "vars": {
            "Stored": "$2a$12$Kx..."
          }
        }
      ]
    }
  ]
};
